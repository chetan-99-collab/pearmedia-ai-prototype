import { useState } from "react";
import { analyzeImage, generateImageHF } from "../utils/apiHelpers";
import ImageCard from "./ImageCard";

const WorkflowImage = () => {
  const [analysis, setAnalysis] = useState("");
  const [image, setImage] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = async () => {
      const base64 = reader.result.split(",")[1];

      const result = await analyzeImage(base64);
      setAnalysis(result);

      const img = await generateImageHF(result);
      setImage(img);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div>
      <h2>Image to Variations</h2>

      <input type="file" onChange={handleUpload} />

      {analysis && (
        <>
          <h3>Analysis</h3>
          <p>{analysis}</p>
        </>
      )}

      {image && <ImageCard src={image} />}
    </div>
  );
};

export default WorkflowImage;