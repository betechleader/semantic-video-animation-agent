import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {InformationGraphicProps} from './types';

export const KnowledgeInfographic: React.FC<InformationGraphicProps> = (props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const startFrame = Math.round((props.start_ms / 1000) * fps);
  const endFrame = Math.round((props.end_ms / 1000) * fps);
  if (frame < startFrame || frame >= endFrame) return null;
  const duration = endFrame - startFrame;
  const localFrame = frame - startFrame;
  const enter = spring({fps, frame: localFrame, config: {damping: 18, stiffness: 150, mass: 0.8}});
  const exit = Math.min(1, (endFrame - frame) / Math.min(duration * .15, fps * .16));
  const opacity = exit * interpolate(enter, [0, .2, 1], [0, 1, 1], {extrapolateRight: 'clamp'});
  const y = interpolate(enter, [0, 1], [-36, 0], {extrapolateRight: 'clamp'});
  const titleSize = Math.max(28, Math.min(52, Math.round(props.width / 12)));
  const bodySize = Math.max(21, Math.min(35, Math.round(props.width / 17)));
  const commonCard: React.CSSProperties = {background: 'rgba(10, 17, 30, .88)', border: '1px solid rgba(255,255,255,.2)', boxShadow: '0 18px 42px rgba(0,0,0,.38)', borderRadius: 22, padding: '16px 18px', color: '#fff'};
  const list = props.variant === 'number_list';
  const columns = list && props.width < props.height ? 1 : 2;
  const unit = Math.min(props.width, props.height);
  const gap = Math.max(5, Math.round(unit * .015));
  const itemSize = Math.min(unit * .058, props.width * (columns === 1 ? .062 : .041));
  // Compress the stagger on short cues so all items are readable by mid-scene.
  const delay = Math.min(fps * .105, duration * .24 / Math.max(1, props.items.length - 1));
  const revealFrames = Math.min(fps * .28, duration * .24);
  const cards = (
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap}}>
      {(list ? props.items : props.items.slice(0, 2)).map((item, index) => {
        const t = Math.min(1, Math.max(0, (localFrame - index * delay) / revealFrames));
        const reveal = 1 - (1 - t) ** 3;
        const color = list || index === 1 ? props.accent_color : '#B6C6D8';
        const offset = (1 - reveal) * gap * (index === 0 ? -3 : 3);
        return (
          <div key={index} style={{
            ...commonCard, display: 'flex', alignItems: 'center', gap: gap * 1.6,
            fontFamily: 'KnowledgeChinese, Microsoft YaHei, sans-serif',
            fontSize: itemSize, lineHeight: 1.22, fontWeight: 700, overflowWrap: 'anywhere',
            padding: `${gap * 1.4}px ${gap * 2}px`, borderRadius: gap * 1.6,
            justifyContent: list ? 'flex-start' : 'center', textAlign: list ? 'left' : 'center',
            borderTop: list ? commonCard.border : `${gap * .55}px solid ${color}`,
            opacity: reveal, transform: list ? `translateY(${(1 - reveal) * gap * 2}px)` : `translateX(${offset}px)`,
          }}>
            {list && <span style={{color, fontSize: '0.85em', fontWeight: 900, flexShrink: 0,
              borderRight: '1px solid #ffffff42', paddingRight: gap * 1.5}}>0{index + 1}</span>}
            <span>{item}</span>
          </div>
        );
      })}
    </div>
  );
  const content = list || props.variant === 'comparison' ? cards
      : <div style={{display: 'flex', alignItems: 'stretch', gap: 7}}>{props.items.map((item, index) => <React.Fragment key={item}><div style={{...commonCard, flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center', minHeight: 90}}><span style={{color: props.accent_color, fontSize: bodySize * .8, fontWeight: 900}}>{index + 1}</span><span style={{fontSize: bodySize}}>{item}</span></div>{index < props.items.length - 1 ? <div style={{alignSelf: 'center', color: props.accent_color, fontSize: bodySize * 1.2}}>→</div> : null}</React.Fragment>)}</div>;
  return <div style={{position: 'absolute', left: '7%', right: '7%', top: '9%', opacity, transform: `translateY(${y}px)`, zIndex: 12}}>
    <div style={{color: '#fff', fontFamily: 'KnowledgeChinese, Microsoft YaHei, PingFang SC, sans-serif', fontSize: titleSize, fontWeight: 900, lineHeight: 1.15, marginBottom: 12, textShadow: '-1px -1px 0 rgba(0,0,0,.55), 1px 1px 0 rgba(0,0,0,.55), 0 4px 12px rgba(0,0,0,.6)'}}><span style={{color: props.accent_color}}>● </span>{props.headline}</div>
    {content}
  </div>;
};
