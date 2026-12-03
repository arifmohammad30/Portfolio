import { aboutData } from '../api/aboutData';
import { GraduationCap, Trophy, Layers, Palette } from 'lucide-react';

const AboutMetrics = () => {
  const renderMetricIcon = (type) => {
    switch (type) {
      case 'graduation':
        return <GraduationCap size={20} />;
      case 'trophy':
        return <Trophy size={20} />;
      case 'layers':
        return <Layers size={20} />;
      case 'palette':
      default:
        return <Palette size={20} />;
    }
  };

  const getMetricColor = (index) => {
    switch (index) {
      case 0: return { iconColor: '#3b82f6', bg: 'rgba(59, 130, 246, 0.08)' };
      case 1: return { iconColor: '#10b981', bg: 'rgba(16, 185, 129, 0.08)' };
      case 2: return { iconColor: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.08)' };
      case 3: return { iconColor: '#f97316', bg: 'rgba(249, 115, 22, 0.08)' };
      default: return { iconColor: '#3b82f6', bg: 'rgba(59, 130, 246, 0.08)' };
    }
  };

  return (
    <div className="about-metrics-bar">
      {aboutData.metrics.map((metric, idx) => {
        const theme = getMetricColor(idx);

        return (
          <div key={metric.id || idx} className="metric-item">
            <div className="metric-icon-badge" style={{ color: theme.iconColor, background: theme.bg }}>
              {renderMetricIcon(metric.icon)}
            </div>
            <div className="metric-text">
              <span className="metric-value">{metric.value}</span>
              <span className="metric-label">{metric.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AboutMetrics;
