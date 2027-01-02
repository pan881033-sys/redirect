export default {
  async fetch(request) {
    const source = new URL(request.url);
    const target = new URL("https://phhwdw.top/2e0d5");

    const basePath = target.pathname.replace(/\/+$/, "");

    target.pathname =
      basePath + (source.pathname === "/" ? "" : source.pathname);

    target.search = source.search;

    return new Response(null, {
      status: 302,
      headers: {
        "Location": target.toString(),
        "Cache-Control": "no-store, max-age=0"
      }
    });
  }
};
