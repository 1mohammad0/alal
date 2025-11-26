export default {
  async fetch(request) {
    const target = "https://sites.google.com/view/grohe-tasisaty-eshagi/home"; // سایت خودت

    const url = new URL(request.url);
    const proxyUrl = target + url.pathname + url.search;

    const response = await fetch(proxyUrl, {
      method: request.method,
      headers: request.headers,
    });

    let body = await response.text();

    return new Response(body, {
      status: response.status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }
}
