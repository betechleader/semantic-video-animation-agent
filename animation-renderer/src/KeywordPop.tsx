import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Stroke, useTheme} from './MotionTheme';
import {keywordMotion} from './keywordMotion';
import type {KeywordPopProps} from './types';

const positions: Record<KeywordPopProps['position'], React.CSSProperties> = {
  'top-left': {left: '8%', top: '6%'},
  'top-right': {right: '8%', top: '6%'},
  'bottom-left': {left: '8%', bottom: '36%'},
  'bottom-right': {right: '8%', bottom: '36%'},
  center: {left: '50%', top: '50%', transform: 'translate(-50%, -50%)'},
};

export const KeywordPop: React.FC<KeywordPopProps> = (props) => {
  const theme = useTheme();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const motion = keywordMotion(frame, fps, props.start_ms, props.end_ms);
  if (!motion) return null;

  const {width, height, text, position} = props;
  const length = Array.from(text).length;
  const rows = Math.max(1, Math.ceil(length / 9));
  const fontSize = Math.min(width / (length > 8 ? 11 : 9), height * .39 / (rows * 1.25 + .5), 118);
  const anchor = position.replace('-', ' ');
  return <div style={{position: 'absolute', inset: 0, opacity: motion.opacity}}>
    <div style={{position: 'absolute', inset: 0,
      background: `radial-gradient(ellipse 95% 34% at ${anchor}, rgba(5,18,37,.65), transparent)`}} />
    <div style={{position: 'absolute', ...positions[position], width: 'max-content', maxWidth: '84%',
      fontFamily: theme.font, fontSize,
      fontWeight: 750, lineHeight: 1.25, letterSpacing: '.04em', textAlign: 'center',
      color: '#FFFCF4', textShadow: '0 .035em .12em rgba(6,16,31,.7)'}}>
      {/* Keep the mask fixed while the letters slide through it. */}
      <div style={{overflow: 'hidden'}}>
        <div style={{transform: `translateY(${motion.offset}em)`, textWrap: 'balance', overflowWrap: 'anywhere'}}>
          {text}
        </div>
      </div>
      <Stroke color={theme.bright} progress={motion.ink} />
    </div>
  </div>;
};
