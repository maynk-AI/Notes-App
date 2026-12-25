import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res) => {
  try {
    const ip = req.ip || req.socket.remoteAddress || "anonymous";

    const { success } = await ratelimit.limit(ip);

    if (!success) {
      return res.status(429).json({
        message: "Too many requests. Please try again later.",
      });
    }

    next();
  } catch {
    return res.status(503).json({
      message: "Rate limit service unavailable. Check Upstash credentials and connectivity.",
    });
  }
};

export default rateLimiter;
