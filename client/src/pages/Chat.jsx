
import { useState } from "react";

export default function Chat() {
  const [question, setQuestion] = useState("");

  return (
    <div style={{
      padding: "50px",
      minHeight: "80vh",
      background: "#f0fdf4"
    }}>
      <h1 style={{ color: "green" }}>
        🌱 KrishiSathi AI Chat
      </h1>

      <p>Chat page successfully loaded!</p>

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Type your farming question"
        style={{
          padding: "12px",
          width: "300px",
          maxWidth: "100%"
        }}
      />

      <p>You typed: {question}</p>
    </div>
  );
}
