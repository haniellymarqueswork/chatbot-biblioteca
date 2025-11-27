import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;

    const newMessage = { sender: "user", text: input };

    setMessages([...messages, newMessage]);
    setInput("");

   //chamar backende em node futuramente
    const botResponse = {
      sender: "bot",
      text: "Olá! Eu sou o chatbot da biblioteca 👋",
    };

     setMessages((prev) => [...prev, botResponse]);
  }

   return (
    <div style={styles.container}>
      <h2>Chatbot da Biblioteca</h2>


     <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              background:
                msg.sender === "user" ? "#aee2ff" : "#e6e6e6",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>


      <div style={styles.inputArea}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite sua mensagem..."
        />
        <button style={styles.button} onClick={sendMessage}>
          Enviar
        </button>
      </div>
    </div>
  );
}


const styles = {
  container: {
    width: "400px",
    margin: "0 auto",
    marginTop: "40px",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontFamily: "Arial",
  },
  chatBox: {
    height: "300px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    padding: "10px",
    background: "#f8f8f8",
    borderRadius: "5px",
    marginBottom: "10px",
  },
  message: {
    maxWidth: "70%",
    padding: "8px 12px",
    borderRadius: "8px",
  },
  inputArea: {
    display: "flex",
    gap: "8px",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  button: {
    padding: "8px 12px",
    cursor: "pointer",
  },
};