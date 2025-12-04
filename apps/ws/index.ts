import { prisma } from "db/client";

Bun.serve({
  port: 8081,
  fetch(req, server) {
    if (server.upgrade(req)) {
      return;
    }
    return new Response("Upgrade failed", { status: 500 });
  },
  websocket: {
    async message(ws, message) {
      try {
        const user = await prisma.user.create({
          data: {
            email: Math.random().toString(),
            password: Math.random().toString(),
          },
        });

        console.log("✅ Created user:", user.id, user.email);
        ws.send(`created: ${user.email}`);
      } catch (err) {
        console.error("❌ DB error in websocket:", err);
        ws.send(`error: ${String(err)}`);
      }
    },
  },
});
