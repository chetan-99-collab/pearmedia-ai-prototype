// ✅ TEXT ENHANCEMENT (Gemini)
export const enhancePrompt = async (input) => {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${process.env.REACT_APP_GEMINI_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Enhance this into a detailed image prompt with style, lighting, and camera details:\n${input}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await res.json();
    console.log("Enhance Response:", data);

    if (!data?.candidates) {
      return "❌ API Error: " + JSON.stringify(data);
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error(error);
    return "❌ Failed to enhance prompt";
  }
};


// ✅ IMAGE ANALYSIS (Gemini)
export const analyzeImage = async (base64) => {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${process.env.REACT_APP_GEMINI_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Describe this image in terms of objects, colors, and artistic style.",
                },
                {
                  inlineData: {
                    mimeType: "image/png",
                    data: base64,
                  },
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await res.json();
    console.log("Image Analysis:", data);

    if (!data?.candidates) {
      return "❌ API Error: " + JSON.stringify(data);
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error(error);
    return "❌ Failed to analyze image";
  }
};


// ✅ IMAGE GENERATION (HuggingFace)
export const generateImageHF = async (prompt) => {
  try {
    const res = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.REACT_APP_HF_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: prompt,
          options: { wait_for_model: true },
        }),
      }
    );

    const contentType = res.headers.get("content-type");

    if (contentType.includes("application/json")) {
      const errorData = await res.json();
      console.error("HF Error:", errorData);
      return null;
    }

    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};