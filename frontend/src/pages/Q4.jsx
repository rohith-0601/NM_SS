import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Q4() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Defaults set to Q3’s outputs (the actual Mersenne primes, not exponents)
  const [startP, setStartP] = useState(
    "1475979915214180235084898622737381736312066145333169775147771216478570297878078949377407337049389289382748507531496480477281264838760259191814463365330269540496961201113430156902396093989090226259326935025281409614983499388222831448598601834318536230923772641390209490231836446899608210795482963763094236630945410832793769905399982457186322944729636418890623372171723742105636440368218459649632948538696905872650486914434637457507280441823676813517852099348660847172579408422316678097670224011990280170474894487426924742108823536808485072502240519452587542875349976558572670229633962575212637477897785501552646522609988869914013540483809865681250419497686697771007"
  );

  const [endP, setEndP] = useState(
    "446087557183758429571151706402101809886208632412859901111991219963404685792820473369112545269003989026153245931124316702395758705693679364790903497461147071065254193353938124978226307947312410798874869040070279328428810311754844108094878252494866760969586998128982645877596028979171536962503068429617331702184750324583009171832104916050157628886606372145501702225925125224076829605427173573964812995250569412480720738476855293681666712844831190877620606786663862190240118570736831901886479225810414714078935386562497968178729127629594924411960961386713946279899275006954917139758796061223803393537381034666494402951052059047968693255388647930440925104186817009640171764133172418132836351"
  );

  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const questionText = `Brocard's conjecture: there are at least four prime numbers between (pn)^2 and (pn+1)^2,
where pn is the n-th prime number, for every n ≥ 2. Use the two Mersenne primes obtained in #3
and determine at least four prime numbers between the squares of those numbers.`;

  const pythonCode = `
import gmpy2
from gmpy2 import mpz, next_prime

def first_primes_between_squares(pn, pn1, count=4):
    low = mpz(pn) ** 2
    high = mpz(pn1) ** 2
    primes = []
    candidate = next_prime(low)
    while candidate < high and len(primes) < count:
        primes.append(candidate)
        candidate = next_prime(candidate)
    return primes

M_start = mpz(pn)
M_end = mpz(pn1)
primes = first_primes_between_squares(M_start, M_end, count=4)
for p in primes:
    print(p)
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonCode);
    toast.success("Code copied!");
  };

  const runCode = () => {
    setData(null);
    setLoading(true);
    axios
      .get("http://127.0.0.1:5000/api/q4", { params: { startP, endP } })
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        toast.error("Failed to fetch data");
        setLoading(false);
      });
  };

  // --- styles (unchanged) ---
  const pageStyle = {
    minHeight: "100vh",
    padding: "20px",
    boxSizing: "border-box",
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
    color: darkMode ? "#f8f8f2" : "#111",
    maxHeight: "300px",
    overflowY: "auto",
    overflowX: "auto",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: darkMode ? "#3a3a55" : "#f0f0f0"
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
    backgroundColor: "#4c9aff",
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
        <h1>Question 4</h1>
        <button onClick={toggleDarkMode} style={buttonStyle}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div style={gridStyle}>
        {/* Question + Inputs */}
        <div style={cardStyle}>
          <h2>Question</h2>
          <p>{questionText}</p>
          <label>
            Start Mersenne prime (pn):
            <input type="text" value={startP} onChange={e => setStartP(e.target.value)} style={inputStyle} />
          </label>
          <label>
            End Mersenne prime (pn+1):
            <input type="text" value={endP} onChange={e => setEndP(e.target.value)} style={inputStyle} />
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
              backgroundColor: "#777",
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
            data?.primes?.length > 0 ? data.primes.map((p, i) => <p key={i}>Prime {i + 1}: {p}</p>) :
              data ? <p>No primes found.</p> : <p>Click "Run Code" above to see the output</p>}
        </div>
        {!loading && data?.runtime_seconds && <p>Time taken: {data.runtime_seconds}s</p>}
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={buttonStyle} onClick={() => navigate("/")}>Home</button>
          <button style={buttonStyle} onClick={() => navigate("/q3")}>← Previous</button>
        </div>
        <button style={buttonStyle} onClick={() => navigate("/q5")}>Next →</button>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Q4;
