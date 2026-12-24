import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {TimelineParameters} from './types';
import {useTheme} from './MotionTheme';
import {timelineMotion} from './timelineMotion';

type Props = TimelineParameters & {start_ms: number; end_ms: number; width: number; height: number};

const left = 106;
const right = 434;
const axis = 131;

export const TimeComparison: React.FC<Props> = ({
  headline, start_ms, end_ms, item_start_ms, items, width, height,
}) => {
  const {bright: gold, font, sketch} = useTheme();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const state = timelineMotion(frame, fps, start_ms, end_ms, item_start_ms);
  if (!state) return null;

  const {opacity, draw, ticks, nodes} = state;
  const chartWidth = Math.min(width, height * 1.08);
  const tip = left + (right - left) * draw;
  const labels = items.map(label => label.trim().replace(/([年月周天])之([前后後])$/, '$1$2'));

  return <div style={{position: 'absolute', top: 0, width, opacity,
    background: 'linear-gradient(180deg, rgba(6,18,38,.84), rgba(6,18,38,.54) 51%, transparent)'}}>
    <div style={{width: chartWidth, margin: '0 auto', position: 'relative', aspectRatio: '540 / 212'}}>
      <svg viewBox="0 0 540 212" width="100%" height="100%" role="img" aria-label={headline}>
        <title>{headline}</title>
        <g transform={`translate(0 ${axis})`}>
          <path d={sketch ? `M${left} 0 Q${(left+tip)/2} -6 ${tip} 0` : `M${left} 0 H${tip}`} stroke={gold} strokeWidth="3" strokeLinecap="round" />
          {ticks.map((progress, i) => {
            const x = left + (i + 1) * (right - left) / 12;
            const major = (i + 1) % 3 === 0;
            return <line key={i} x1={x} x2={x} y1="9" y2={9 + progress * (major ? 16 : 7)}
              stroke="#fff" strokeWidth={major ? 2.6 : 1.6} strokeLinecap="round"
              opacity={progress * (major ? .9 : .55)} />;
          })}
          {/* A traveling point leads the stroke. It becomes the far endpoint. */}
          <g transform={`translate(${tip} 0)`} opacity={Math.sin(draw * Math.PI)}>
            <circle r="15" fill={gold} opacity=".22" />
            <circle r="7" fill="#fff" />
          </g>
          {nodes.map(({pulse, reveal}, i) => {
            const color = i ? gold : '#fff';
            return <g key={i} transform={`translate(${i ? right : left} 0)`}>
              <circle r={12 + pulse * 27} stroke={color} strokeWidth="2" fill="none"
                opacity={reveal * (1 - pulse)} />
              <circle r={i ? 15 : 11} fill="#101F33" stroke={color} strokeWidth="2.5"
                opacity={i ? reveal : .46 + reveal * .54} />
              <circle r={(i ? 8 : 5.5) * reveal} fill={color} />
            </g>;
          })}
        </g>
      </svg>
      {labels.map((label, i) => {
        const {reveal} = nodes[i];
        const size = Math.min(i ? 52 : 38, 177 / Array.from(label).length);
        return <div key={i} style={{
          position: 'absolute', bottom: '51%', left: (i ? right : left) / 540 * 100 + '%',
          transform: 'translateX(-50%)', overflow: 'hidden', whiteSpace: 'nowrap',
          fontFamily: font,
          fontSize: size * chartWidth / 540, fontWeight: i ? 750 : 550, lineHeight: 1.35,
          color: i ? gold : '#fff', textShadow: '0 .04em .14em rgba(4,13,28,.75)',
        }}>
          <div style={{opacity: reveal, transform: `translateY(${(1 - reveal) * 100}%)`}}>{label}</div>
        </div>;
      })}
    </div>
  </div>;
};
