export default {
  async fetch(request) {
    const source = new URL(request.url);
    const target = new URL("https://eace8.oeppetdi.top/");

    target.pathname = source.pathname;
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
