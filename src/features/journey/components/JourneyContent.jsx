import GlassCard from '../../../global/components/GlassCard';
import { heroData } from '../../hero/api/heroData';

const JourneyContent = () => {
  const [layer1, layer2] = heroData.layers;

  return (
    <>
      <div className="layer2-content" id="layer2-content">
        <GlassCard number={layer1.number} titleLines={layer1.titleLines}>
          <p>{layer1.description}</p>
        </GlassCard>
      </div>

      <div className="layer3-content" id="layer4-content">
        <GlassCard number={layer2.number} titleLines={layer2.titleLines}>
          <p>{layer2.description}</p>
        </GlassCard>
      </div>
    </>
  );
};

export default JourneyContent;
