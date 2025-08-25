import {useEffect, useState} from "react";

export function App() {
  const [form, setForm] = useState('filler')
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3001/solve', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
    })
        .then(response => response.json())
        .then(data => setForm(JSON.stringify(data)))
        .catch(err => setError(err.message));
  }, []);

  return (
      <div>
        {error ? error : form}
      </div>
  );
}
