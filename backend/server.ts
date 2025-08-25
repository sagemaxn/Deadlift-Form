import type {PyModule} from "node-calls-python";

import cors from "cors";
import express, {type Request, type Response } from "express";
import {interpreter as py} from "node-calls-python";

const app = express();
app.use(cors({
  credentials: true,
  origin: "http://localhost:5173",
}));
app.use(express.json());

const PORT = 3001;

let solver : PyModule;

async function initPython() {
  solver = await py.import("/solver.py", true);
  console.log(solver);
}

app.post("/solve", async (req: Request, res: Response) => {
  try {

    //calls python solver function
    const result = await py.call(solver, "solve");

    res.json(result);
  } catch (err) {
    console.error("Error making post request to /solve", err);
    res.status(500).send("Internal server error");
  }
});

initPython()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:3001`);
    });
  })
  .catch((e: unknown) => {
    console.error("Failed to initialize Python runtime:", e);
    process.exit(1);
  });
