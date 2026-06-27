import { useState } from "react";
import axios from "axios";

function App() {

  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {

    const lines = input
      .split("\n")
      .map(item => item.trim())
      .filter(item => item !== "");

    try {

      const response = await axios.post(
        "http://localhost:5000/bfhl",
        {
          data: lines
        }
      );

      setResult(response.data);

    } catch (error) {

      alert("API Call Failed");

      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Bajaj Full Stack Challenge</h1>

      <textarea
        rows="10"
        cols="50"
        placeholder="Enter nodes..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Submit
      </button>

      <br /><br />

      {result && (
  <div>
    <h2>Summary</h2>

    <p>
      Total Trees: {result.summary.total_trees}
    </p>

    <p>
      Total Cycles: {result.summary.total_cycles}
    </p>

    <p>
      Largest Tree Root: {result.summary.largest_tree_root}
    </p>

    <h2>Invalid Entries</h2>

    <ul>
      {result.invalid_entries.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>

    <h2>Duplicate Edges</h2>

    <ul>
  {result.duplicate_edges.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
</ul>

<h2>Hierarchies</h2>

{result.hierarchies.map((item, index) => (
  <div
    key={index}
    style={{
      border: "1px solid black",
      padding: "10px",
      marginBottom: "10px"
    }}
  >
    <p><strong>Root:</strong> {item.root}</p>

    {item.depth && (
      <p><strong>Depth:</strong> {item.depth}</p>
    )}

    {item.has_cycle && (
      <p><strong>Cycle Detected</strong></p>
    )}
  </div>
))}

</div>
)}
    </div>
  );
}

export default App;