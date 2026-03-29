import { useState } from "react";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";

function App() {
  const [tab, setTab] = useState("text");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pear Media AI Tool</h1>

      <button onClick={() => setTab("text")}>Text Workflow</button>
      <button onClick={() => setTab("image")}>Image Workflow</button>

      <hr />

      {tab === "text" ? <WorkflowText /> : <WorkflowImage />}
    </div>
  );
}

export default App;