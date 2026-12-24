import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {useTheme} from './MotionTheme';
import type {SubtitleCue} from './types';

type Props = {cues?: SubtitleCue[]; width: number; height: number; onPaper?: boolean};

export const DynamicSubtitles: React.FC<Props> = ({cues = [], width, height, onPaper = false}) => {
  const theme = useTheme();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = Math.round(frame * 1000 / fps);
  const cue = cues.find(c => nowMs >= c.start_ms && nowMs < c.end_ms);
  if (!cue) return null;

  // Keep the full line stationary when an individual word becomes active.
  const lines = cue.line_break
    ? [cue.words.slice(0, cue.line_break), cue.words.slice(cue.line_break)]
    : [cue.words];
  const longest = Math.max(...lines.map(line => Array.from(line.map(w => w.text).join('')).length));
  // Old props may lack line_break. Let the browser balance those captions.
  const columns = Math.min(12, Math.max(10, longest));
  const fontSize = Math.floor(Math.min(72, height * .075, width * .84 / (columns * 1.04)));
  const paperHighlight = theme.sketch ? '#AE311B' : '#006452';
  const progress = Math.min(1, (nowMs - cue.start_ms) / 140);
  const offset = (1 - progress) ** 2;

  return <div style={{
    position: 'absolute', inset: 'auto 0 0', zIndex: 20, textAlign: 'center',
    padding: '1.6em 7% ' + height * .062 + 'px',
    background: onPaper ? 'transparent' : 'linear-gradient(transparent, rgba(5, 14, 26, .38) 55%, rgba(5, 14, 26, .46))',
    fontFamily: 'KnowledgeChinese, Microsoft YaHei, PingFang SC, sans-serif',
    fontSize, fontWeight: 600, lineHeight: 1.32, letterSpacing: '.02em',
    textShadow: onPaper ? 'none' : '0 .035em .09em rgba(0,0,0,.9), 0 0 .24em rgba(0,0,0,.55)',
    overflowWrap: 'anywhere', textWrap: 'balance',
  }}>
    <div style={{opacity: 1 - .35 * offset, transform: `translateY(${offset * .16}em)`}}>
      {lines.map((line, row) => <div key={row}>
        {line.map((word, i) => {
          const spoken = word.emphasized && nowMs >= word.start_ms;
          return <span key={i} style={{color: onPaper ? (spoken ? paperHighlight : '#0B202B') : (spoken ? theme.bright : '#FFFDF7')}}>{word.text}</span>;
        })}
      </div>)}
    </div>
  </div>;
};
