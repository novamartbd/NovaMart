
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API health check
    if (url.pathname === "/api/health") {
      return Response.json({
        success: true,
        project: "NOVAMART",
        platform: "Cloudflare"
      });
    }

    // Serve website files
    return env.ASSETS.fetch(request);
  }
};
