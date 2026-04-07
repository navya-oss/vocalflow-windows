import React, { useState, useRef } from "react";

function Recorder() {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.start();
    setListening(true);

    recognition.onresult = (event) => {
      setText(event.results[0][0].transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop(); // ✅ ACTUAL STOP
    }
    setListening(false);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <button
        onClick={startListening}
        disabled={listening}
        style={styles.startBtn}
      >
        🎤 Start
      </button>

      <button
        onClick={stopListening}
        disabled={!listening}
        style={styles.stopBtn}
      >
        ⛔ Stop
      </button>

      <div style={styles.output}>
        <p>{text || "Your speech will appear here..."}</p>
      </div>
    </div>
  );
}

const styles = {
  startBtn: {
    padding: "10px 20px",
    margin: "10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },
  stopBtn: {
    padding: "10px 20px",
    margin: "10px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },
  output: {
    marginTop: "15px",
    padding: "10px",
    background: "#f1f1f1",
    borderRadius: "5px",
    minHeight: "50px",
  },
};

export default Recorder;