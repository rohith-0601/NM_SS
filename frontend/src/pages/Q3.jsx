import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Q3() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [startP, setStartP] = useState(2201);
  const [endP, setEndP] = useState(2299);
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const questionText = `3. Find all Mersenne primes for p between 2201 and 2299. 
A Mersenne prime is of the form M_p = 2^p - 1, where p is prime and passes the Lucas-Lehmer test.`;

  const pythonCode = `
import gmpy2

def lucas_lehmer(p):
    if p == 2:
        return True
    M = gmpy2.mpz(2)**p - 1
    s = gmpy2.mpz(4)
    for _ in range(p - 2):
        s = (s * s - 2) % M
    return s == 0

for p in range(${startP}, ${endP + 1}):
    if gmpy2.is_prime(p) and lucas_lehmer(p):
        M = gmpy2.mpz(2)**p - 1
        print(f"M_${"{p}"} = 2^{p} - 1 is a Mersenne prime!")
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonCode);
    toast.success("Code copied to clipboard!");
  };

  const runCode = () => {
    setData(null);
    setLoading(true);

    axios
      .get(`http://127.0.0.1:5000/api/q3?start=${startP}&end=${endP}`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch Q3 data");
        setLoading(false);
      });
  };

  const pageStyle = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    padding: "20px",
    boxSizing: "border-box",
    backgroundColor: darkMode ? "#121212" : "#f0f8ff",
    color: darkMode ? "#eee" : "#000",
  };

  const cardStyle = {
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    backgroundColor: darkMode ? "#1e1e1e" : "#fff",
    border: darkMode ? "1px solid #333" : "1px solid #ddd",
  };

  const codeBlockStyle = {
    fontFamily: "monospace",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    color: darkMode ? "#f8f8f2" : "#131212ff",
    marginTop: "10px",
    maxHeight: "300px",
    overflowX: "auto",
    overflowY: "auto",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: darkMode ? "#2b2b3c" : "#f7f9fb",
  };

  const inputStyle = {
    padding: "8px",
    borderRadius: "6px",
    border: darkMode ? "1px solid #555" : "1px solid #ccc",
    width: "80px",
    backgroundColor: darkMode ? "#333" : "#fff",
    color: darkMode ? "#eee" : "#000",
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    backgroundColor: darkMode ? "#4db6ac" : "#4db6ac",
    color: darkMode ? "#121212" : "#000",
  };

  const topGridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
    flexWrap: "wrap",
  };

  const outputStyle = {
    maxHeight: "400px",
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
        <h1>Question 3</h1>
        <button onClick={toggleDarkMode} style={buttonStyle}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Top row: Question left, Code right */}
      <div style={topGridStyle}>
        <div style={cardStyle}>
          <h2>Question</h2>
          <p>{questionText}</p>
        </div>

        <div style={{ ...cardStyle, position: "relative" }}>
          <h2>Code</h2>
          <button
            onClick={copyToClipboard}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: darkMode ? "#777" : "#888",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Copy
          </button>
          <pre style={codeBlockStyle}>{pythonCode}</pre>

          <div
            style={{
              marginTop: "20px",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <label>
              Start p:
              <input
                type="number"
                value={startP}
                onChange={(e) => setStartP(Number(e.target.value))}
                style={inputStyle}
              />
            </label>
            <label>
              End p:
              <input
                type="number"
                value={endP}
                onChange={(e) => setEndP(Number(e.target.value))}
                style={inputStyle}
              />
            </label>
            <button onClick={runCode} style={buttonStyle}>
              Run Code
            </button>
          </div>
        </div>
      </div>

      {/* Output Card full width */}
      <div style={{ ...cardStyle, marginBottom: "20px" }}>
        <h2>Output</h2>
        <div style={outputStyle}>
          {loading ? (
            <p>Loading...</p>
          ) : data?.mersenne_primes?.length > 0 ? (
            data.mersenne_primes.map((item, index) => (
              <p key={index}>
                M<sub>{item.p}</sub> = {item.mersenne_number}
              </p>
            ))
          ) : data ? (
            <p>No Mersenne primes found.</p>
          ) : (
            <p>Click "Run Code" under the code to see the output</p>
          )}
        </div>
        {!loading && data && <p>Time taken: {data.runtime_seconds} seconds</p>}
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={buttonStyle} onClick={() => navigate("/")}>
            Home
          </button>
          <button style={buttonStyle} onClick={() => navigate("/q2")}>
            ← Previous
          </button>
        </div>
        <button style={buttonStyle} onClick={() => navigate("/q4")}>
          Next →
        </button>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Q3;
