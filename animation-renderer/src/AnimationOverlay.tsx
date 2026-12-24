import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {StyleContext} from './MotionTheme';
import {TextPage} from './TextPage';
import {KeywordPop} from './KeywordPop';
import {QuoteCard} from './QuoteCard';
import {MediaVisual} from './MediaVisual';
import {KnowledgeInfographic} from './KnowledgeInfographic';
import {TimeComparison} from './TimeComparison';
import {DynamicSubtitles} from './DynamicSubtitles';
import {ChineseFontLoader} from './ChineseFontLoader';
import type {AnimationOverlayProps} from './types';

export const AnimationOverlay: React.FC<AnimationOverlayProps> = (props) => (
  <StyleContext.Provider value={props.motionStyle ?? 'minimal'}>
    <ChineseFontLoader fontDataUri={props.fontDataUri}>
      <AbsoluteFill style={{backgroundColor: 'transparent'}}>
        {props.animations.map((animation) => {
          if (animation.text_page && animation.type !== 'media_visual') {
            return <TextPage key={animation.id} scene={animation} cues={props.subtitleCues} width={props.width} height={props.height} />;
          }
          if (animation.type === 'keyword_pop') {
            return <KeywordPop key={animation.id} {...animation.parameters} start_ms={animation.start_ms} end_ms={animation.end_ms} width={props.width} height={props.height} fps={props.fps} durationInFrames={props.durationInFrames} />;
          }
          if (animation.type === 'quote_card') {
            return <QuoteCard key={animation.id} {...animation.parameters} start_ms={animation.start_ms} end_ms={animation.end_ms} width={props.width} height={props.height} />;
          }
          if (animation.type === 'info_graphic') {
            const layout = {start_ms: animation.start_ms, end_ms: animation.end_ms, width: props.width, height: props.height};
            return animation.parameters.variant === 'timeline'
              ? <TimeComparison key={animation.id} {...animation.parameters} {...layout} />
              : <KnowledgeInfographic key={animation.id} {...animation.parameters} {...layout} />;
          }
          const asset = props.mediaAssets?.find((candidate) => candidate.asset_id === animation.parameters.asset_id);
          const placement = props.mediaPlacements?.find((candidate) => candidate.animation_id === animation.id);
          return <MediaVisual key={animation.id} {...animation.parameters} data_uri={asset?.static_file ? staticFile(asset.static_file) : asset?.data_uri} mime_type={asset?.mime_type} placement={placement} start_ms={animation.start_ms} end_ms={animation.end_ms} width={props.width} height={props.height} />;
        })}
        <DynamicSubtitles cues={props.subtitleCues} width={props.width} height={props.height} />
      </AbsoluteFill>
    </ChineseFontLoader>
  </StyleContext.Provider>
);
