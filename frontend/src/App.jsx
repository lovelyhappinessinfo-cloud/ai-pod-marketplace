import { useState } from "react";
import { generateProduct } from "./api";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    if (!prompt) return;
    const data = await generateProduct(prompt);
    setResult(data.result);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Product Generator</h1>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Введи опис продукту"
        style={{ width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleGenerate}>Згенерувати продукт</button>
      <div style={{ marginTop: "20px" }}>
        <strong>Результат:</strong>
        <p>{result}</p>
      </div>
    </div>
  );
}

export default App;
