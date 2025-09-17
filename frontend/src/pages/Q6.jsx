import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Q6() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pValues, setPValues] = useState("2203,2281"); 
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const questionText = `Using the Mersenne primes obtained in Q3, compute the corresponding perfect numbers using N = 2^(p-1) * (2^p - 1) and verify their correctness.`;

  const pythonCode = `
def perfect_number_from_mersenne(p, M_p):
    N = (1 << (p - 1)) * M_p
    sigma_part1 = (1 << p) - 1
    sigma_part2 = 1 + M_p
    sigma_val = sigma_part1 * sigma_part2
    print(N, sigma_val, 2*N)
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonCode);
    toast.success("Code copied");
  };

  const runCode = () => {
    setData(null);
    setLoading(true);
    axios
      .get(`http://127.0.0.1:5000/api/q6?p_values=${encodeURIComponent(pValues)}`)
      .then((res) => { setData(res.data); setLoading(false); })
      .catch((err) => { console.error(err); toast.error("Failed to fetch Q6 data"); setLoading(false); });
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
    width: "100%"
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#b22050ff",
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
        <h1>Question 6</h1>
        <button onClick={toggleDarkMode} style={buttonStyle}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Question Card */}
      <div style={cardStyle}>
        <h2>Question</h2>
        <p>{questionText}</p>
        <label>
          Enter comma-separated p values: 
          <input
            type="text"
            value={pValues}
            onChange={(e) => setPValues(e.target.value)}
            placeholder="e.g., 2203,2281"
            style={inputStyle}
          />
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
              backgroundColor: "#9f086dff",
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
              data?.perfect_numbers?.length > 0 ? (
                data.perfect_numbers.map((item, index) => (
                  <p key={index}>
                    Perfect Number for p={item.p}: {item.perfect_number.length > 60 
                      ? `${item.perfect_number.slice(0,30)}...${item.perfect_number.slice(-30)}`
                      : item.perfect_number
                    }
                  </p>
                ))
              ) : data ? <p>{data?.message || "No perfect numbers found."}</p> :
                <p>Click "Run Code" above to see the output</p>}
          </div>
          {!loading && data?.runtime_seconds && (
            <p>Time taken: {data.runtime_seconds}s</p>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={buttonStyle} onClick={() => navigate("/")}>Home</button>
          <button style={buttonStyle} onClick={() => navigate("/q5")}>← Previous</button>
        </div>
        <button style={buttonStyle} onClick={() => navigate("/q7")}>Next →</button>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Q6;
