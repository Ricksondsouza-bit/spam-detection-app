import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  const checkSpam = async () => {
    if (!message.trim()) return alert("Please enter a message!");

    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    setResult(data.prediction);
  };

  return (
    <div className="app-container">
      <h1>📩 Spam Detection App</h1>

      <textarea
        placeholder="Type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={checkSpam}>Check Message</button>

      {result && (
        <div className={`result-box ${result === "Spam" ? "spam" : "ham"}`}>
          Result: {result}
        </div>
      )}
    </div>
  );
}

export default App;



