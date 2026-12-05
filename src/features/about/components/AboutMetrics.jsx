import { memo } from 'react';
import { aboutData } from '../api/aboutData';
import { GraduationCap, Trophy, Layers, Palette } from 'lucide-react';

const renderMetricIcon = (type) => {
  switch (type) {
    case 'graduation':
      return <GraduationCap size={20} aria-hidden="true" />;
    case 'trophy':
      return <Trophy size={20} aria-hidden="true" />;
    case 'layers':
      return <Layers size={20} aria-hidden="true" />;
    case 'palette':
    default:
      return <Palette size={20} aria-hidden="true" />;
  }
};

const METRIC_THEMES = [
  { iconColor: '#3b82f6', bg: 'rgba(59, 130, 246, 0.08)' },
  { iconColor: '#10b981', bg: 'rgba(16, 185, 129, 0.08)' },
  { iconColor: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.08)' },
  { iconColor: '#f97316', bg: 'rgba(249, 115, 22, 0.08)' }
];

const AboutMetrics = memo(() => {
  return (
    <div className="about-metrics-bar">
      {aboutData.metrics.map((metric, idx) => {
        const theme = METRIC_THEMES[idx % METRIC_THEMES.length];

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
});

AboutMetrics.displayName = 'AboutMetrics';

export default AboutMetrics;
