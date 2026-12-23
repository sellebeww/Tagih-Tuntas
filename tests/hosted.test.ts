import { expect, it, vi } from "vitest";

it("hosted mode loads the DB from the key-value store and writes mutations back", async () => {
  vi.stubEnv("KV_REST_API_URL", "https://kv.example");
  vi.stubEnv("KV_REST_API_TOKEN", "t");
  const kv = new Map<string, string>();
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    const [, op, key] = new URL(url).pathname.split("/");
    if (op === "set") kv.set(key, init.body as string);
    return Response.json({ result: kv.get(key) ?? null });
  });
  const store = await import("../src/server/store");
  const first = await store.withDB(() => store.read());
  expect(kv.size).toBe(1);
  await store.withDB(() => store.mutate({ action: "reset" }));
  expect(JSON.parse([...kv.values()][0]).invoices).toHaveLength(
    first.invoices.length,
  );
  const again = await store.withDB(() => store.read());
  expect(again.invoices).toHaveLength(first.invoices.length);
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("blob mode writes only on mutation and redoes the work after a conflicting write", async () => {
  vi.resetModules();
  vi.stubEnv("BLOB_READ_WRITE_TOKEN", "t");
  let text = "",
    version = 0,
    conflicts = 0,
    writes = 0;
  class BlobPreconditionFailedError extends Error {}
  class BlobNotFoundError extends Error {}
  vi.doMock("@vercel/blob", () => ({
    BlobPreconditionFailedError,
    BlobNotFoundError,
    head: async () => {
      if (!version) throw new BlobNotFoundError();
      return { etag: String(version) };
    },
    get: async () =>
      version
        ? {
            statusCode: 200,
            stream: new Response(text).body,
            blob: { etag: `W/${version}` },
          }
        : null,
    put: async (_: string, body: string, o: { ifMatch?: string }) => {
      if (conflicts-- > 0) {
        const other = JSON.parse(text);
        other.vendors[0].name = "Ditulis pihak lain";
        text = JSON.stringify(other);
        version++;
      }
      if ((o.ifMatch ?? "0") !== String(version))
        throw new BlobPreconditionFailedError();
      text = body;
      version++;
      writes++;
    },
  }));
  const store = await import("../src/server/store");
  const db = await store.withDB(store.read);
  await store.withDB(store.read);
  expect(writes).toBe(1);
  conflicts = 1;
  const { id, vendorId } = db.invoices.find((i) => i.status === "draft")!;
  await store.withDB(() =>
    store.mutate({ action: "log", id, vendorId, note: "Uji", minutes: 1 }),
  );
  const saved = JSON.parse(text);
  expect(writes).toBe(2);
  expect(saved.vendors[0].name).toBe("Ditulis pihak lain");
  expect(
    saved.invoices.find((i: { id: string }) => i.id === id).activities.at(-1)
      .note,
  ).toBe("Uji");
  vi.unstubAllEnvs();
  vi.doUnmock("@vercel/blob");
});
