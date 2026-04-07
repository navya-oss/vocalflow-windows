import React from "react";
import Recorder from "./components/Recorder";
import { mockDeepgramBalance, mockGrokBalance } from "./config";

function App() {
  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <h1 style={styles.title}>🎙 VocalFlow Windows Clone</h1>
        <p style={styles.subtitle}>Real-time Speech to Text</p>

        <div style={styles.card}>
          <Recorder />
        </div>

        <div style={styles.balanceCard}>
          <h3>API Balances</h3>
          <div style={styles.row}>
            <span>Deepgram</span>
            <span>{mockDeepgramBalance}</span>
          </div>
          <div style={styles.row}>
            <span>Grok</span>
            <span>{mockGrokBalance}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  wrapper: {
    width: "100%",
    maxWidth: "500px",
    textAlign: "center",
    fontFamily: "Arial",
  },
  title: {
    color: "white",
    marginBottom: "5px",
  },
  subtitle: {
    color: "#ddd",
    marginBottom: "20px",
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  balanceCard: {
    marginTop: "20px",
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "5px 0",
  },
};

export default App;