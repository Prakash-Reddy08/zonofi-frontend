import React from 'react';
import { Typography, Tooltip } from '@mui/material';
import './slab-progress.style.scss';

interface SlabProgressProps {
  sourceName: string;
  destName: string;
  progress: number; // 0 to 100
  progressColor?: string;
  sourceColor?: string;
  destColor?: string;
  tooltipContent?: React.ReactNode;
}

/** Abbreviate slab label for circle display (e.g. "Slab 1" → "S1") to match Figma and prevent text overflow */
function getCircleLabel(name: string): string {
  const trimmed = name.trim();
  const match = trimmed.match(/Slab\s*(\d+)/i);
  if (match) return `S${match[1]}`;
  if (trimmed.toLowerCase() === 'completed') return '✓';
  return trimmed.length > 3 ? trimmed.slice(0, 2) : trimmed;
}

export const SlabProgress: React.FC<SlabProgressProps> = ({
  sourceName,
  destName,
  progress,
  progressColor = '#7733d9',
  sourceColor = '#7733d9',
  destColor = '#0984e3',
  tooltipContent,
}) => {
  const defaultTooltip = (
    <div className="tooltip-content">
      <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
        {sourceName} Completed
      </Typography>
      <Typography variant="body2" sx={{ mb: 0.5 }}>
        Achieve target to reach {destName}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        Current: {progress}%
      </Typography>
    </div>
  );

  return (
    <Tooltip title={tooltipContent || defaultTooltip} arrow>
      <div className="slab-progress-container">
        <div className="slab-circle" style={{ backgroundColor: sourceColor }}>
          <span className="slab-circle-label">
            {getCircleLabel(sourceName)}
          </span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
              backgroundColor: progressColor,
            }}
            data-complete={progress === 100}
          />
        </div>

        <div className="slab-circle" style={{ backgroundColor: destColor }}>
          <span className="slab-circle-label">{getCircleLabel(destName)}</span>
        </div>
      </div>
    </Tooltip>
  );
};

export default SlabProgress;
