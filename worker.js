
export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const destination = new URL("https://phhwdw.top/2e0d5");

    if (incoming.pathname !== "/") {
      destination.pathname =
        destination.pathname.replace(/\/$/, "") + incoming.pathname;
    }

    if (incoming.search) {
      destination.search = destination.search
        ? destination.search + "&" + incoming.search.slice(1)
        : incoming.search;
    }

    return new Response(null, {
      status: 302,
      headers: {
        "Location": destination.toString(),
        "Cache-Control": "no-store, max-age=0"
      }
    });
  }
};
// Initial GitHub deployment
