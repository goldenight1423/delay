const express = require("express");

const app = express();

app.use(express.json());

const DEFAULT_SECONDS = 5;
const MAX_SECONDS = 600;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/wait", async (req, res) => {
  const rawSeconds = req.body?.seconds;
  const seconds = Number.isFinite(rawSeconds) ? rawSeconds : Number(rawSeconds);

  const waitSeconds = Number.isFinite(seconds) ? seconds : DEFAULT_SECONDS;

  if (waitSeconds < 0 || waitSeconds > MAX_SECONDS) {
    return res.status(400).json({
      ok: false,
      error: `seconds debe estar entre 0 y ${MAX_SECONDS}`
    });
  }

  await sleep(waitSeconds * 1000);

  return res.status(200).json({
    ok: true,
    message: "ok",
    waitedSeconds: waitSeconds
  });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`n8n-delay-app escuchando en puerto ${port}`);
});
