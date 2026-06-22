const express = require("express");
const cors = require("cors");
const { createClient } = require("redis");

const app = express();
const PORT = process.env.BACKEND_PORT || process.env.PORT || 3001;
const REDIS_HOST = process.env.REDIS_HOST || "cache";
const REDIS_PORT = process.env.REDIS_PORT || 6379;

app.use(cors());
app.use(express.json());

const redisClient = createClient({
  url: `redis://${REDIS_HOST}:${REDIS_PORT}`
});

redisClient.on("error", (err) => {
  console.error("Erreur Redis:", err.message);
});

async function start() {
  await redisClient.connect();
  console.log(`Connecté à Redis sur ${REDIS_HOST}:${REDIS_PORT}`);

  app.get("/health", async (req, res) => {
    res.json({ status: "ok", service: "taskflow-backend" });
  });

  app.get("/tasks", async (req, res) => {
    const data = await redisClient.get("tasks");
    res.json(data ? JSON.parse(data) : []);
  });

  app.post("/tasks", async (req, res) => {
    const title = (req.body.title || "").trim();
    if (!title) {
      return res.status(400).json({ error: "Le titre est obligatoire" });
    }

    const data = await redisClient.get("tasks");
    const tasks = data ? JSON.parse(data) : [];
    const task = {
      id: Date.now(),
      title,
      done: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(task);
    await redisClient.set("tasks", JSON.stringify(tasks));
    res.status(201).json(task);
  });

  app.patch("/tasks/:id/toggle", async (req, res) => {
    const id = Number(req.params.id);
    const data = await redisClient.get("tasks");
    const tasks = data ? JSON.parse(data) : [];
    const task = tasks.find((item) => item.id === id);

    if (!task) {
      return res.status(404).json({ error: "Tâche introuvable" });
    }

    task.done = !task.done;
    await redisClient.set("tasks", JSON.stringify(tasks));
    res.json(task);
  });

  app.delete("/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);
    const data = await redisClient.get("tasks");
    const tasks = data ? JSON.parse(data) : [];
    const filteredTasks = tasks.filter((item) => item.id !== id);
    await redisClient.set("tasks", JSON.stringify(filteredTasks));
    res.status(204).send();
  });

  app.listen(PORT, () => {
    console.log(`API TaskFlow démarrée sur le port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Impossible de démarrer l'API:", err);
  process.exit(1);
});
