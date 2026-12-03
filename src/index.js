
export default {
  async fetch(request, env) {
    const allowedOrigin = "https://novamartbd.github.io";
    const origin = request.headers.get("Origin");

    const cors = {
      "Access-Control-Allow-Origin": allowedOrigin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    };

    if (origin && origin !== allowedOrigin) {
      return Response.json(
        { success: false, message: "Origin not allowed" },
        { status: 403 }
      );
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return Response.json({
        success: true,
        project: "NOVAMART",
        platform: "Cloudflare"
      }, { headers: cors });
    }

    if (url.pathname !== "/api/upload" || request.method !== "POST") {
      return Response.json(
        { success: false, message: "Not found" },
        { status: 404, headers: cors }
      );
    }

    try {
      if (!env.IMGBB_API_KEY) {
        return Response.json(
          { success: false, message: "Upload service not configured" },
          { status: 500, headers: cors }
        );
      }

      const formData = await request.formData();
      const image = formData.get("image");

      if (!image || typeof image === "string") {
        return Response.json(
          { success: false, message: "Image is required" },
          { status: 400, headers: cors }
        );
      }

      if (!image.type.startsWith("image/") || image.size > 5 * 1024 * 1024) {
        return Response.json(
          { success: false, message: "Only images up to 5MB are allowed" },
          { status: 400, headers: cors }
        );
      }

      const uploadData = new FormData();
      uploadData.append("image", image);

      const result = await fetch(
        "https://api.imgbb.com/1/upload?key=" +
          encodeURIComponent(env.IMGBB_API_KEY),
        {
          method: "POST",
          body: uploadData
        }
      );

      const data = await result.json();

      if (!result.ok || !data.success) {
        return Response.json(
          { success: false, message: "ImgBB upload failed" },
          { status: 502, headers: cors }
        );
      }

      return Response.json({
        success: true,
        url: data.data.url,
        message: "Image uploaded successfully"
      }, { headers: cors });

    } catch (error) {
      return Response.json(
        { success: false, message: "Upload failed" },
        { status: 500, headers: cors }
      );
    }
  }
};
