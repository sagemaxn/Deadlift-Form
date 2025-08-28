import type { PyModule } from "node-calls-python";

import cors from "cors";
import express, { type Request, type Response } from "express";
import { interpreter as py } from "node-calls-python";

interface SolveBody {
  arm: number;
  femur: number;
  tibia: number;
  torso: number;
}

const app = express();
app.use(cors());
app.use(express.json());

let solver: PyModule;

async function initPython() {
  solver = await py.import("/solver.py", true);
  console.log("Solver.py loaded");
}

app.post("/solve", async (req: Request<object, object, SolveBody>, res: Response) => {
  try {
    const { arm, femur, tibia, torso } = req.body;

    const result = await py.call(
      solver,
      "solve",
      arm,
      femur,
      tibia,
      torso,
    );

    res.json(result);
  } catch (err) {
    console.error("Solve error:", err);
    res.status(500).json({ error: "Failed to call solver" });
  }
});

const PORT: string = process.env.PORT ?? "3001";

initPython()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((e: unknown) => {
    console.error("Failed to initialize Python runtime:", e);
    process.exit(1);
  });
