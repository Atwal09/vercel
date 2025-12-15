import React from "react";

const App = () => {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚧 We’ll Be Back Soon!</h1>
        <p style={styles.text}>
          Our website is currently under maintenance.
          <br />
          We’re working hard to improve your experience.
        </p>

        <p style={styles.subText}>
          ⏰ Expected to be back shortly
        </p>

        <button style={styles.button} onClick={() => window.location.reload()}>
          Refresh Page
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    width: "90%",
    maxWidth: "420px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.25)",
  },
  title: {
    marginBottom: "15px",
    color: "#333",
  },
  text: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "10px",
  },
  subText: {
    fontSize: "14px",
    color: "#888",
    marginBottom: "25px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#2c5364",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default App;
