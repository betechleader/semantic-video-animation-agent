import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {keywordMotion} from './keywordMotion';
import type {KeywordPopProps} from './types';

const positions: Record<KeywordPopProps['position'], React.CSSProperties> = {
  'top-left': {left: '8%', top: '6%'},
  'top-right': {right: '8%', top: '6%'},
  'bottom-left': {left: '8%', bottom: '10%'},
  'bottom-right': {right: '8%', bottom: '10%'},
  center: {left: '50%', top: '50%', transform: 'translate(-50%, -50%)'},
};

const InkStroke: React.FC<{color: string; progress: number}> = ({color, progress}) => (
  <svg viewBox="0 0 240 24" preserveAspectRatio="none" fill="none" stroke={color}
    strokeLinecap="round" aria-hidden="true"
    style={{display: 'block', width: '100%', height: '.40em', marginTop: '-.06em',
      filter: 'drop-shadow(0 2px 3px rgba(8,20,36,.35))'}}>
    {progress > 0 && <path d="M5 17 Q93 -1 234 8" strokeWidth="5" pathLength="1"
      strokeDasharray="1" strokeDashoffset={1 - progress} />}
    {progress > .72 && <path d="M149 17 Q185 12 222 14" strokeWidth="2.4" pathLength="1"
      strokeDasharray="1" strokeDashoffset={(1 - progress) / .28} />}
  </svg>
);

export const KeywordPop: React.FC<KeywordPopProps> = (props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const motion = keywordMotion(frame, fps, props.start_ms, props.end_ms);
  if (!motion) return null;

  const {width, height, text, color, position} = props;
  const fontSize = Math.round(Math.min(width / (Array.from(text).length > 8 ? 11 : 9), height / 10, 118));
  const anchor = position.replace('-', ' ');
  return <div style={{position: 'absolute', inset: 0, opacity: motion.opacity}}>
    <div style={{position: 'absolute', inset: 0,
      background: `radial-gradient(ellipse 95% 34% at ${anchor}, rgba(5,18,37,.65), transparent)`}} />
    <div style={{position: 'absolute', ...positions[position], width: 'max-content', maxWidth: '84%',
      fontFamily: 'KnowledgeChinese, Microsoft YaHei, PingFang SC, sans-serif', fontSize,
      fontWeight: 650, lineHeight: 1.25, letterSpacing: '.04em', textAlign: 'center',
      color: '#FFFCF4', textShadow: '0 .035em .12em rgba(6,16,31,.7)'}}>
      {/* Keep the mask fixed while the letters slide through it. */}
      <div style={{overflow: 'hidden'}}>
        <div style={{transform: `translateY(${motion.offset}em)`, textWrap: 'balance', overflowWrap: 'anywhere'}}>
          {text}
        </div>
      </div>
      <InkStroke color={color} progress={motion.ink} />
    </div>
  </div>;
};
