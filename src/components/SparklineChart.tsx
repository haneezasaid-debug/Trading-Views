import React, { useState } from 'react';

interface SparklineChartProps {
  data: number[];
  isPositive: boolean;
  height?: number;
  showHoverTooltip?: boolean;
}

export const SparklineChart: React.FC<SparklineChartProps> = ({
  data,
  isPositive,
  height = 100,
  showHoverTooltip = true,
}) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 10;
  const chartHeight = height - padding * 2;
  const width = 300;

  // Calculate points
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - padding - ((val - min) / range) * chartHeight;
    return { x, y, val };
  });

  const strokeColor = isPositive ? '#22c55e' : '#ef4444'; // Green or Red
  const gradientId = `sparkline-grad-${Math.random().toString(36).substr(2, 9)}`;

  // SVG Path
  const linePath = points.reduce(
    (acc, pt, i) => (i === 0 ? `M ${pt.x},${pt.y}` : `${acc} L ${pt.x},${pt.y}`),
    ''
  );

  const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;

  return (
    <div className="relative w-full h-full flex flex-col justify-end group cursor-crosshair">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
        onMouseLeave={() => setHoverIndex(null)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const ratio = Math.max(0, Math.min(1, mouseX / rect.width));
          const index = Math.round(ratio * (data.length - 1));
          setHoverIndex(index);
        }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.35" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Background Grid Lines */}
        <line x1="0" y1={height * 0.25} x2={width} y2={height * 0.25} stroke="#2a2e39" strokeDasharray="3 3" strokeWidth="1" />
        <line x1="0" y1={height * 0.5} x2={width} y2={height * 0.5} stroke="#2a2e39" strokeDasharray="3 3" strokeWidth="1" />
        <line x1="0" y1={height * 0.75} x2={width} y2={height * 0.75} stroke="#2a2e39" strokeDasharray="3 3" strokeWidth="1" />

        {/* Area fill */}
        <path d={areaPath} fill={`url(#${gradientId})`} />

        {/* Smooth Stroke line */}
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interactive Hover Point & Vertical Guide */}
        {hoverIndex !== null && points[hoverIndex] && (
          <g>
            <line
              x1={points[hoverIndex].x}
              y1="0"
              x2={points[hoverIndex].x}
              y2={height}
              stroke="#8d90a2"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <circle
              cx={points[hoverIndex].x}
              cy={points[hoverIndex].y}
              r="4.5"
              fill={strokeColor}
              stroke="#0f131e"
              strokeWidth="2"
            />
          </g>
        )}
      </svg>

      {/* Floating Hover Tooltip */}
      {showHoverTooltip && hoverIndex !== null && points[hoverIndex] && (
        <div
          className="absolute top-1 pointer-events-none z-20 transform -translate-x-1/2 bg-[#2a2e39] text-[#dfe2f2] text-xs font-mono font-semibold px-2 py-0.5 rounded shadow-lg border border-[#434656]"
          style={{
            left: `${(hoverIndex / (data.length - 1)) * 100}%`,
          }}
        >
          {points[hoverIndex].val.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      )}
    </div>
  );
};
