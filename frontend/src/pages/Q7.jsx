import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Q7() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [number1, setNumber1] = useState("10000000000000000000000000000000000000000000000012");
  const [number2, setNumber2] = useState("100000000000000000000000000000000000000000000000088");
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const questionText = `Goldbach's Conjecture (b): Every even number > 2 is the sum of two primes. Test it for two 50+ digit even numbers.`;

  const pythonCode = `
from sympy import isprime, nextprime

def goldbach_pair(N: int):
    assert N % 2 == 0 and N > 2
    p = 2
    while p <= N // 2:
        q = N - p
        if isprime(p) and isprime(q):
            return p, q
        p = nextprime(p)
    return None

N1 = ${number1}
N2 = ${number2}
pair1 = goldbach_pair(N1)
pair2 = goldbach_pair(N2)
print(pair1, pair2)
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonCode);
    toast.success("Code copied!");
  };

  const runCode = () => {
    setData(null);
    setLoading(true);
    axios
      .get("http://127.0.0.1:5000/api/q7", { params: { N1: number1, N2: number2 } })
      .then(res => { setData(res.data); setLoading(false); })
      .catch(err => { console.error(err); toast.error("Failed to fetch Q7 data"); setLoading(false); });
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
    width: "100%",
    marginTop: "10px"
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#de674dff",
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

  const formatNumber = (numStr) => {
    return numStr.length > 60 
      ? `${numStr.slice(0,30)}...${numStr.slice(-30)}` 
      : numStr;
  };

  return (
    <div style={pageStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Question 7</h1>
        <button onClick={toggleDarkMode} style={buttonStyle}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Question Card */}
      <div style={cardStyle}>
        <h2>Question</h2>
        <p>{questionText}</p>
        <label>
          First even number:
          <input type="text" value={number1} onChange={e => setNumber1(e.target.value)} style={inputStyle} />
        </label>
        <label>
          Second even number:
          <input type="text" value={number2} onChange={e => setNumber2(e.target.value)} style={inputStyle} />
        </label>
      </div>

      {/* Code + Output Grid */}
      <div style={gridStyle}>
        {/* Code Section */}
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
              backgroundColor: "#ef6612ff",
              color: "#fff",
              cursor: "pointer"
            }}
          >Copy</button>
          <pre style={codeStyle}>{pythonCode}</pre>
          <button onClick={runCode} style={buttonStyle}>Run Code</button>
        </div>

        {/* Output Section */}
        <div style={cardStyle}>
          <h2>Output</h2>
          <div style={outputStyle}>
            {loading ? <p>Loading...</p> :
              data?.pairs?.length === 2 ? (
                <>
                  <p>Goldbach for {number1}: ({formatNumber(data.pairs[0][0].toString())}, {formatNumber(data.pairs[0][1].toString())})</p>
                  <p>Goldbach for {number2}: ({formatNumber(data.pairs[1][0].toString())}, {formatNumber(data.pairs[1][1].toString())})</p>
                  {data.runtime_seconds && <p>Time taken: {data.runtime_seconds}s</p>}
                </>
              ) : data ? <p>{data?.message || "No pairs found."}</p> :
                <p>Click "Run Code" above to see the output</p>}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={buttonStyle} onClick={() => navigate("/")}>Home</button>
          <button style={buttonStyle} onClick={() => navigate("/q6")}>← Previous</button>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Q7;
