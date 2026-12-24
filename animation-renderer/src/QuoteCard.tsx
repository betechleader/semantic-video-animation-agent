import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {QuoteCardProps} from './types';
import {graphicMotion} from './graphicMotion';
import {Stroke, useTheme} from './MotionTheme';

export const QuoteCard: React.FC<QuoteCardProps> = (props) => {
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const motion = graphicMotion(useCurrentFrame(), fps, props.start_ms, props.end_ms, 2);
  if (!motion) return null;
  const [heading, copy] = motion.items;
  const {width, height, headline, body} = props;
  const unit = Math.min(width, height);
  const cardWidth = Math.min(width * .84, height * 1.38);
  const available = cardWidth - unit * .12;
  const sizeFor = (length: number, max: number, fraction: number) => {
    let size = unit * max;
    while (size > 6 && Math.ceil(length / Math.max(1, Math.floor(available / size))) * size * 1.4 > height * fraction) size--;
    return size;
  };
  return <div style={{
    position: 'absolute', left: (width - cardWidth) / 2, top: '9%', width: cardWidth,
    boxSizing: 'border-box', opacity: motion.opacity, transform: `translateY(${(1 - heading.reveal)*unit*.05}px)`,
    background: theme.paper, color: theme.ink, boxShadow: theme.shadow,
    borderLeft: `${unit * .011}px solid ${theme.accent}`, borderRadius: unit * (theme.sketch ? .006 : .024),
    padding: unit * .042, fontFamily: theme.font, lineHeight: 1.35, overflowWrap: 'anywhere'}}>
    <div style={{width: 'fit-content', maxWidth: '100%', fontSize: sizeFor(headline.length, .052, .13),
      fontWeight: 800, color: theme.accent, marginBottom: '.24em'}}>
      {headline}<Stroke progress={heading.ink}/>
    </div>
    <div style={{fontSize: sizeFor(body.length, .064, .32), fontWeight: 600, opacity: copy.reveal,
      transform: `translateY(${.25*(1-copy.reveal)}em)`}}>{body}</div>
  </div>;
};
