const HeroCanvas = ({ canvasRef }) => {
  return (
    <div className="canvas-container">
      <canvas id="hero-video-canvas" ref={canvasRef}></canvas>
    </div>
  );
};

export default HeroCanvas;
