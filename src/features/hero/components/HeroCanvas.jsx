const HeroCanvas = ({ canvasRef }) => {
  return (
    <div className="canvas-container">
      <canvas id="hero-video-canvas" ref={canvasRef}></canvas>
      <div className="layer2-shadow" id="layer2-shadow"></div>
      <div className="layer4-shadow" id="layer4-shadow"></div>
    </div>
  );
};

export default HeroCanvas;
