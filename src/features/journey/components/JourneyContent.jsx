import GlassCard from '../../../global/components/GlassCard';

const JourneyContent = () => {
  return (
    <>
      <div className="layer2-content" id="layer2-content">
        <GlassCard number="01" titleLines={['Where', 'Ideas', 'Take', 'Shape.']}>
          <p>Turning imagination into portraits that inspire.</p>
        </GlassCard>
      </div>

      <div className="layer3-content" id="layer4-content">
        <GlassCard number="02" titleLines={['Intelligent', 'Systems &', 'Web', 'Applications.']}>
          <p>Creating AI-powered solutions and scalable full-stack software.</p>
        </GlassCard>
      </div>
    </>
  );
};

export default JourneyContent;
