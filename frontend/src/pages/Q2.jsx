import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Q2() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [startN, setStartN] = useState(2);
  const [endN, setEndN] = useState(1040);
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();

  const questionText = `2. 11 is prime, 111 is not prime. We use the notation 1N to mean N ones. 
For example, 1_7 = 1111111. 
If N is prime, 1N might be prime. If N is not prime, 1N cannot be prime. 
Determine the repunit primes for N between 2 and 1040.`;

  const pythonCode = `
from sympy import isprime, primerange

def repunit(n):
    """Return the number consisting of n ones."""
    return int("1" * n)

repunit_primes = []
for n in primerange(2, 1041):
    Rn = repunit(n)
    if isprime(Rn):
        repunit_primes.append((n, Rn))

for n, Rn in repunit_primes:
    print(f"1_{n} = {Rn}")
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonCode);
    toast.success("Code copied to clipboard!");
  };

  const runCode = () => {
    if (!startN || !endN) {
      toast.error("Please enter both start and end values.");
      return;
    }

    setData(null);
    setLoading(true);

    axios
      .get(`http://127.0.0.1:5000/api/q2?start=${startN}&end=${endN}`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch Q2 data");
        setLoading(false);
      });
  };

  const pageStyle = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    padding: "20px",
    backgroundColor: darkMode ? "#121212" : "#e0f2f7",
    color: darkMode ? "#f8f8f2" : "#000",
    transition: "all 0.3s ease",
  };

  const cardStyle = {
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "20px",
    border: darkMode ? "1px solid #333" : "1px solid #d5e5f0",
    backgroundColor: darkMode ? "#1e1e2f" : "#f0f9fc",
    boxShadow: darkMode ? "0 4px 20px rgba(0,0,0,0.5)" : "0 4px 12px rgba(0,0,0,0.1)",
  };

  const codeBlockStyle = {
    backgroundColor: darkMode ? "#2b2b3c" : "#f7f9fb",
    padding: "10px",
    borderRadius: "8px",
    overflowX: "auto",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    color: darkMode ? "#f8f8f2" : "#000",
    marginBottom: "10px",
    fontFamily: "monospace",
  };

  const buttonStyle = {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    backgroundColor: darkMode ? "#4a90e2" : "#a0d8ef",
    color: "#fff",
  };

  const inputStyle = {
    padding: "6px 10px",
    borderRadius: "6px",
    border: darkMode ? "1px solid #555" : "1px solid #ccc",
    marginLeft: "5px",
    width: "80px",
    backgroundColor: darkMode ? "#2b2b3c" : "#fff",
    color: darkMode ? "#f8f8f2" : "#000",
  };

  const outputStyle = {
    maxHeight: "600px",
    overflowY: "auto",
    overflowX: "auto",
    padding: "10px",
    backgroundColor: darkMode ? "#2c2c3f" : "#fdfdfd",
    borderRadius: "8px",
    wordBreak: "break-word",
    whiteSpace: "pre-wrap",
    fontFamily: "monospace",
  };

  return (
    <div style={pageStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Question 2</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{ ...buttonStyle, backgroundColor: darkMode ? "#ff9800" : "#4a90e2" }}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Question Card */}
      <div style={cardStyle}>
        <p>{questionText}</p>
      </div>

      {/* Code + Inputs + Output Grid */}
      <div style={{ display: "flex", gap: "20px", flex: 1, flexWrap: "wrap" }}>
        {/* Code Card */}
        <div style={{ ...cardStyle, flex: 1, minWidth: "300px", position: "relative" }}>
          <button
            onClick={copyToClipboard}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: darkMode ? "#555" : "#888",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Copy
          </button>
          <pre style={codeBlockStyle}>{pythonCode}</pre>

          {/* Inputs + Run */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <label>
              Start N:
              <input
                type="number"
                value={startN}
                onChange={(e) => setStartN(Number(e.target.value))}
                style={inputStyle}
              />
            </label>
            <label>
              End N:
              <input
                type="number"
                value={endN}
                onChange={(e) => setEndN(Number(e.target.value))}
                style={inputStyle}
              />
            </label>
            <button onClick={runCode} style={buttonStyle}>
              Run Code
            </button>
          </div>
        </div>

        {/* Output Card */}
        <div style={{ ...cardStyle, flex: 1, minWidth: "300px" }}>
          <h2>Output</h2>
          <div style={outputStyle}>
            {loading ? (
              <p>Loading...</p>
            ) : data ? (
              <>
                {data.repunit_primes.map((item) => (
                  <p key={item.n}>
                    1<sub>{item.n}</sub> = {item.repunit}
                  </p>
                ))}
                <p>Time taken: {data.runtime_seconds} seconds</p>
              </>
            ) : (
              <p>Click "Run Code" under the code to see the output</p>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={buttonStyle} onClick={() => navigate("/")}>
            Home
          </button>
          <button style={buttonStyle} onClick={() => navigate("/q1")}>
            ← Previous
          </button>
        </div>
        <button style={buttonStyle} onClick={() => navigate("/q3")}>
          Next →
        </button>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Q2;
