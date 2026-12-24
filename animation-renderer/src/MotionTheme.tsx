import React, {createContext, useContext} from 'react';
import type {MotionStyle} from './graphicMotion';

export const StyleContext = createContext<MotionStyle>('minimal');
const font = 'KnowledgeChinese, Microsoft YaHei, PingFang SC, sans-serif';
const themes = {
  minimal: {sketch: false, font, ink: '#F7FAFE', accent: '#74EBD3', bright: '#74EBD3',
    paper: 'rgba(10,25,37,.94)', edge: '#FFFFFF38', shadow: '0 .16em .55em #02122238'},
  sketch: {sketch: true, font: 'KaiTi, STKaiti, ' + font, ink: '#222E3C', accent: '#B33727', bright: '#FFDA65',
    paper: '#FFF5DB', edge: '#2B344A', shadow: '.09em .12em 0 #192737, 0 .15em .4em #03132638'},
};

export const useTheme = () => themes[useContext(StyleContext)];

// A fixed SVG path is deterministic even when Remotion renders frames out of order.
export const Stroke: React.FC<{progress: number; color?: string}> = ({progress, color}) => {
  const theme = useTheme();
  return <svg viewBox="0 0 240 24" preserveAspectRatio="none" fill="none"
    stroke={color ?? theme.accent} strokeLinecap="round" aria-hidden="true"
    style={{display: 'block', width: '100%', height: '.35em', marginTop: '-.04em'}}>
    {progress > 0 && <path d={theme.sketch ? 'M5 17 Q93 -1 234 8' : 'M3 10 H237'}
      strokeWidth={theme.sketch ? 5 : 4} pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} />}
    {theme.sketch && progress > .72 && <path d="M149 17 Q185 12 222 14" strokeWidth="3"
      pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - progress) / .28} />}
  </svg>;
};

export const Ordinal: React.FC<{value: string; ink: number}> = ({value, ink}) => {
  const theme = useTheme();
  return <span style={{position: 'relative', flex: 'none', display: 'grid', placeItems: 'center',
    width: '1.65em', height: '1.54em', color: theme.accent, fontWeight: 800,
    fontFamily: 'Arial, sans-serif', fontVariantNumeric: 'tabular-nums', letterSpacing: '-.035em'}}>
    {value}
    <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}
      viewBox="0 0 70 62" fill="none" stroke={theme.accent} aria-hidden="true">
      {ink > 0 && <path d={theme.sketch
        ? 'M55 8 C30 -5 -4 18 5 43 S80 59 64 19 Q58 4 30 10'
        : 'M68 12 V50'} pathLength="1" strokeDasharray="1" strokeDashoffset={1-ink}
        strokeLinecap="round" strokeWidth={theme.sketch ? 3.4 : 2} />}
    </svg>
  </span>;
};
