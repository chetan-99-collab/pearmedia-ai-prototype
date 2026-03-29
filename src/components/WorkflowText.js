import { useState } from "react";
import { enhancePrompt, generateImageHF } from "../utils/apiHelpers";
import ImageCard from "./ImageCard";

const WorkflowText = () => {
  const [input, setInput] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [image, setImage] = useState("");

  const handleEnhance = async () => {
    const result = await enhancePrompt(input);
    setEnhanced(result);
  };

  const handleGenerate = async () => {
    const img = await generateImageHF(enhanced);
    setImage(img);
  };

  return (
    <div>
      <h2>Text to Image</h2>

      <textarea
        placeholder="Enter prompt..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={4}
        cols={50}
      />

      <br />
      <button onClick={handleEnhance}>Enhance Prompt</button>

      {enhanced && (
        <>
          <h3>Enhanced Prompt</h3>
          <textarea
            value={enhanced}
            onChange={(e) => setEnhanced(e.target.value)}
            rows={4}
            cols={50}
          />

          <br />
          <button onClick={handleGenerate}>Generate Image</button>
        </>
      )}

      {image && <ImageCard src={image} />}
    </div>
  );
};

export default WorkflowText;