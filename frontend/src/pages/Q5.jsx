import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Q5() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [minDigits, setMinDigits] = useState(50);
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const questionText = `Find a palindromic prime number with at least 50 digits.`;

  const pythonCode = `
import gmpy2
from gmpy2 import mpz, is_prime

def generate_palindrome(length):
    half = (length + 1) // 2
    start = 10 ** (half - 1)
    end = 10 ** half
    for i in range(start, end):
        s = str(i)
        pal = s + s[-2::-1]  # odd-length palindrome
        yield mpz(pal)

def find_palindromic_prime(min_digits=50):
    length = min_digits if min_digits % 2 == 1 else min_digits + 1
    while True:
        for pal in generate_palindrome(length):
            if is_prime(pal):
                return pal
        length += 2

pal_prime = find_palindromic_prime(50)
print(pal_prime)
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonCode);
    toast.success("Code copied!");
  };

  const runCode = () => {
    setData(null);
    setLoading(true);
    axios
      .get(`http://127.0.0.1:5000/api/q5?min_digits=${minDigits}`)
      .then((res) => { setData(res.data); setLoading(false); })
      .catch((err) => { console.error(err); toast.error("Failed to fetch data"); setLoading(false); });
  };

  const pageStyle = {
    minHeight: "100vh",
    padding: "20px",
    backgroundColor: darkMode ? "#1e1e1e" : "#f5f5f5",
    color: darkMode ? "#f0f0f0" : "#000",
    fontFamily: "Arial, sans-serif"
  };

  const cardStyle = {
    borderRadius: "12px",
    padding: "20px",
    backgroundColor: darkMode ? "#2c2c2c" : "#fff",
    border: darkMode ? "1px solid #444" : "1px solid #ddd",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    position: "relative"
  };

  const codeStyle = {
    fontFamily: "monospace",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    maxHeight: "300px",
    overflowY: "auto",
    overflowX: "auto",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: darkMode ? "#3a3a55" : "#f0f0f0",
    color: darkMode ? "#f8f8f2" : "#111"
  };

  const inputStyle = {
    padding: "8px",
    borderRadius: "6px",
    border: darkMode ? "1px solid #555" : "1px solid #ccc",
    backgroundColor: darkMode ? "#333" : "#fff",
    color: darkMode ? "#eee" : "#000",
    width: "80px"
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#3cb371",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer"
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px"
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
    fontFamily: "monospace"
  };

  return (
    <div style={pageStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Question 5</h1>
        <button onClick={toggleDarkMode} style={buttonStyle}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div style={gridStyle}>
        {/* Question + Input */}
        <div style={cardStyle}>
          <h2>Question</h2>
          <p>{questionText}</p>
          <label>
            Min Digits:{" "}
            <input type="number" value={minDigits} onChange={e => setMinDigits(parseInt(e.target.value) || 50)} style={inputStyle} />
          </label>
        </div>

        {/* Code */}
        <div style={cardStyle}>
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
              backgroundColor: "#3cb371",
              color: "#fff",
              cursor: "pointer"
            }}
          >Copy</button>
          <pre style={codeStyle}>{pythonCode}</pre>
          <button onClick={runCode} style={buttonStyle}>Run Code</button>
        </div>
      </div>

      {/* Output */}
      <div style={cardStyle}>
        <h2>Output</h2>
        <div style={outputStyle}>
          {loading ? <p>Loading...</p> :
            data?.palindromic_prime ? (
              <>
                <p>
                  {data.palindromic_prime.length > 60
                    ? `${data.palindromic_prime.slice(0,30)}...${data.palindromic_prime.slice(-30)}`
                    : data.palindromic_prime
                  }
                </p>
                <p>Digits: {data.digits}</p>
                <p>Runtime: {data.runtime_seconds}s</p>
              </>
            ) : data ? <p>{data?.message || "No data found."}</p> :
              <p>Click "Run Code" above to see the output</p>}
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={buttonStyle} onClick={() => navigate("/")}>Home</button>
          <button style={buttonStyle} onClick={() => navigate("/q4")}>← Previous</button>
        </div>
        <button style={buttonStyle} onClick={() => navigate("/q6")}>Next →</button>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Q5;
