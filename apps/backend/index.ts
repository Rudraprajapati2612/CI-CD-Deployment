// apps/backend/src/index.ts
import express from "express";
import { prisma } from "db/client";

const app = express();
app.use(express.json());

app.get("/users", async (_, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/user", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "Missing fields" });

  try {
    const user = await prisma.user.create({
      data: { email, password },
    });
    res.status(201).json(user);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(8080, () => console.log("Server running on 8080"));
