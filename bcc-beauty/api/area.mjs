// 出店エリア（/area）の数字を、Vercel の非公開の保管場所から渡す。
// 数字そのものは公開リポに置かない。画面は /area/data.json を読み、vercel.json がここへつなぐ。
// 保管場所の中身は gzip 済みの1ファイル（そのまま渡す）。
const PATH = "area/data.json.gz";

export async function GET(request) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return new Response("not ready", { status: 503 });
  const store = token.split("_")[3].toLowerCase();
  const tag = request.headers.get("if-none-match");
  const r = await fetch(`https://${store}.private.blob.vercel-storage.com/${PATH}`, {
    headers: { authorization: `Bearer ${token}`, ...(tag ? { "if-none-match": tag } : {}) },
  });
  const headers = { "cache-control": "private, no-cache", "x-robots-tag": "noindex" };
  const etag = r.headers.get("etag");
  if (etag) headers.etag = etag;
  if (r.status === 304) return new Response(null, { status: 304, headers });
  if (!r.ok) return new Response("not found", { status: 502 });
  return new Response(r.body, {
    headers: { ...headers, "content-type": "application/json; charset=utf-8", "content-encoding": "gzip" },
  });
}
