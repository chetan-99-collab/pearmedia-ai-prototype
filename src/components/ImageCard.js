const ImageCard = ({ src }) => {
  return (
    <div style={{ marginTop: "10px" }}>
      <img src={src} alt="generated" width="300" />
    </div>
  );
};

export default ImageCard;