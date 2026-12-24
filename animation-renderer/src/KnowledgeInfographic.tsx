import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {chapterNumber, graphicLayout, graphicMotion} from './graphicMotion';
import {Ordinal, Stroke, useTheme} from './MotionTheme';
import type {InformationGraphicProps} from './types';

export const KnowledgeInfographic: React.FC<InformationGraphicProps> = (props) => {
  const {headline, items, variant, width, height} = props;
  const theme = useTheme();
  const {fps} = useVideoConfig();
  const motion = graphicMotion(useCurrentFrame(), fps, props.start_ms, props.end_ms, items.length);
  if (!motion) return null;
  const compare = variant === 'comparison';
  const flow = variant === 'flow';
  const chapter = variant === 'number_list' && items.length === 1 ? chapterNumber(headline) : null;
  const {panel, columns, gap, font, unit} = graphicLayout(width, height, items, compare, flow);
  const space = unit * .019;
  const titleSize = Math.min(unit * .062, (panel - unit * .09) / Math.max(1, Math.ceil(Array.from(headline).length / 2)));
  const {sketch, ink, accent, bright} = theme;
  const border = Math.max(1, unit * (sketch ? .004 : .0016));
  const ruled = sketch ? 'repeating-linear-gradient(0deg, transparent 0, transparent .65em, #48749D1C .65em, #48749D1C .68em)' : undefined;
  const rise = 1 - motion.items[0].reveal;

  return <div style={{position: 'absolute', top: '7%', left: (width - panel) / 2, width: panel,
    fontFamily: theme.font, opacity: motion.opacity, zIndex: 12, color: ink, fontWeight: 750,
    transform: `translateY(${rise * unit * .04}px)`, lineHeight: 1.25, overflowWrap: 'anywhere'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: space * .9, color: '#FFF',
      fontSize: titleSize, marginBottom: space * 1.4, letterSpacing: '.015em',
      textShadow: '0 .05em .22em #030C19, 0 0 .6em #030C1960'}}>
      {sketch ? <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 44 44" style={{flex: 'none'}}>
        <path d="M21 4 L23 41 M4 23 L40 18 M7 6 L37 36 M8 37 L35 5" stroke={bright}
          strokeLinecap="round" strokeWidth="4" />
      </svg> : <div style={{flex: 'none', width: '.12em', height: '.86em', background: bright}} />}
      <span>{headline}</span>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0,1fr))`, gap}}>
      {items.map((item, i) => {
        const {reveal, ink: draw, focus} = motion.items[i];
        const tilt = sketch ? (i % 2 ? 1.1 : -1.1) : 0;
        const dx = compare ? (i % 2 ? 1 : -1) * (1 - reveal) * gap * 3 : 0;
        const dy = compare ? 0 : (1 - reveal) * gap * 2;
        const label = chapter ?? String(i + 1).padStart(2, '0');
        return <div key={i} style={{
          display: 'flex', alignItems: 'center', justifyContent: compare || flow ? 'center' : 'flex-start',
          gap: space, minWidth: 0, fontSize: font, padding: `${space * 1.15}px ${space * 1.22}px`,
          backgroundColor: theme.paper, backgroundImage: ruled, boxShadow: theme.shadow,
          border: `${border}px solid ${theme.edge}`, borderRadius: sketch ? '1% 3% 2% 1% / 4% 9% 4% 7%' : space * 1.15,
          opacity: reveal, position: 'relative', textAlign: compare || flow ? 'center' : 'left',
          transform: `translate(${dx}px,${dy}px) rotate(${tilt}deg) scale(${1 + .022 * focus})`,
        }}>
          {sketch && <span style={{position: 'absolute', top: -space * .55, left: compare ? '39%' : '8%',
            width: unit * .096, height: space * 1.1, background: '#F4C755CB', transform: 'rotate(-5deg)'}} />}
          {flow && i > 0 && <svg aria-hidden="true" width={gap} height={gap} viewBox="0 0 40 40"
            style={{position: 'absolute', ...(columns === 1
              ? {top: -gap - border, left: '50%', transform: 'translateX(-50%) rotate(90deg)'}
              : {left: -gap - border, top: '50%', transform: 'translateY(-50%)'})}}>
            <path d="M6 20 H32 M22 10 L32 20 L22 30" stroke={bright} strokeWidth="4"
              strokeLinecap="round" strokeLinejoin="round" fill="none" pathLength="1"
              strokeDasharray="1" strokeDashoffset={1-draw} />
          </svg>}
          {!compare && !flow && <Ordinal value={label} ink={draw} />}
          <div style={{minWidth: 0, textWrap: 'balance', transform: `translateY(${.2 * (1-reveal)}em)`}}>
            {item}
            {(compare || chapter) && <Stroke progress={draw} color={compare && !i ? (sketch ? '#566982' : '#9DB0C0') : accent} />}
          </div>
        </div>;
      })}
    </div>
  </div>;
};
