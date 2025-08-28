import { useState } from "react";

interface SolveBody {
  arm: number | "";
  femur: number | "";
  tibia: number | "";
  torso: number | "";
}

interface Point {
  [key: string]: [number, number];
}

export function App() {
  const [form, setForm] = useState<SolveBody>({
    arm: "",
    femur: "",
    tibia: "",
    torso: "",
  });

  const [response, setResponse] = useState<Point | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value === "" ? "" : Number(value),
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, v === "" ? 0 : Number(v)])
    );

    fetch("http://localhost:3001/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((data) => setResponse(data))
      .catch((err) => setError(err.message));
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key}>
            <label>
              {key}:{" "}
              <input
                type="number"
                name={key}
                value={form[key as keyof SolveBody]}
                onChange={handleChange}
              />
            </label>
          </div>
        ))}
        <button type="submit">Solve</button>
      </form>

      <div>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>

      {response && (
        <svg
          width="400"
          height="400"
          style={{ border: "1px solid black", marginTop: "1rem" }}
        >
          <Line a={response["Hands"]} b={response["Shoulders"]} color="red" />
          <Line a={response["Shoulders"]} b={response["Hips"]} color="green" />
          <Line a={response["Hips"]} b={response["Knee"]} color="purple" />
          <Line a={response["Knee"]} b={response["Feet"]} color="orange" />

          {Object.entries(response).map(([name, [x, y]]) => (
            <circle key={name} cx={x + 200} cy={400 - y} r={4} fill="blue">
              <title>{name}</title>
            </circle>
          ))}
        </svg>
      )}
    </div>
  );
}

function Line({
  a,
  b,
  color,
}: {
  a: [number, number];
  b: [number, number];
  color?: string;
}) {
  return (
    <line
      x1={a[0] + 200}
      y1={400 - a[1]}
      x2={b[0] + 200}
      y2={400 - b[1]}
      stroke={color}
      strokeWidth={2}
    />
  );
}
