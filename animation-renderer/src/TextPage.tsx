import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {DynamicSubtitles} from './DynamicSubtitles';
import type {RendererAnimation, SubtitleCue} from './types';
import {chapterNumber} from './graphicMotion';
import {useTheme, Stroke} from './MotionTheme';
import {fitPageType, pageLines, pageMotion} from './pageMotion';

type TextScene = Exclude<RendererAnimation, {type: 'media_visual'}>;
type Props = {scene: TextScene; cues?: SubtitleCue[]; width: number; height: number};
type Move = NonNullable<ReturnType<typeof pageMotion>>;

const Lettering: React.FC<{text: string; motion: Move; delay: number; reverse?: boolean}> =
  ({text, motion, delay, reverse}) => {
    const letters = Array.from(text);
    if (letters.length > 12 || !/^[一-鿿]+$/u.test(text)) {
      const t = motion.step(delay);
      return <div style={{opacity: t, transform: `translateY(${(1 - t) * .65}em)`, textWrap: 'balance',
        overflowWrap: 'anywhere', whiteSpace: 'normal'}}>{text}</div>;
    }
    return <div style={{overflow: 'hidden', paddingBottom: '.04em'}}>
      {letters.map((char, i) => {
        const t = motion.step(delay + .32 * i / letters.length);
        return <span key={i} style={{display: 'inline-block', opacity: t,
          transform: `translateY(${(1 - t) * (reverse ? -1 : 1) * 1.12}em) rotate(${(1-t)*6}deg)`}}>{char}</span>;
      })}
    </div>;
  };

const Burst: React.FC<{size: number; motion: Move; color: string; sketch: boolean}> =
  ({size, motion, color, sketch}) => (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true"
      style={{transform: `rotate(${-48 + motion.step(.22)*50 + motion.travel*42}deg) scale(${motion.step(.18)})`}}>
      {Array.from({length: sketch ? 4 : 6}, (_,i) => <path key={i}
        transform={`rotate(${i * (sketch ? 45 : 30)} 50 50)`}
        d={sketch ? 'M47 7 Q52 53 49 93' : 'M50 2 V98'} stroke={color}
        strokeLinecap={sketch ? 'round' : 'butt'} strokeWidth={sketch ? 8 : 9}/>)}
    </svg>
  );

export const TextPage: React.FC<Props> = ({scene, cues, width: w, height: h}) => {
  const {fps} = useVideoConfig();
  const motion = pageMotion(useCurrentFrame(), fps, scene.start_ms, scene.end_ms);
  const {font, sketch} = useTheme();
  if (!motion) return null;
  const {enter, exit, travel, step} = motion;
  const unit = Math.min(w, h);
  const portrait = h > w * 1.1;
  const ink = '#0B202B';
  const paper = sketch ? '#FFF1CD' : '#B3F5DF';
  const red = sketch ? '#C93524' : '#DCFF56';
  const graphic = scene.type === 'info_graphic' ? scene.parameters : null;
  const quote = scene.type === 'quote_card' ? scene.parameters : null;
  const title = scene.type === 'keyword_pop' ? scene.parameters.text : quote?.body || graphic?.items[0] || '';
  const label = graphic?.headline ?? quote?.headline;
  const number = graphic?.items.length === 1 ? chapterNumber(graphic.headline) : null;
  const rows = graphic && graphic.items.length > 1 ? graphic.items : [];
  const dual = graphic?.variant === 'comparison' && rows.length === 2;
  const lines = pageLines(title, portrait && !label);
  const staggered = lines.length === 2;
  const cut = (v: number) => Math.round(v * 1000) / 10;
  const wipe = `polygon(${cut(exit*1.08)}% 0, ${cut(enter*1.08)}% 0, ${cut(enter*1.08-.08)}% 100%, ${cut(exit*1.08-.08)}% 100%)`;
  const size = (line: string) => Math.min(
    fitPageType(line, w*.79, h*(number ? .21 : label ? .29 : .45)/lines.length, unit*(label ? .19 : .32)),
    Array.from(line).length <= 6 ? w*.76/Array.from(line).length : Infinity,
  );
  const topColor = dual && !sketch ? paper : ink;

  return <div style={{position:'absolute', inset:0, zIndex:25, overflow:'hidden', clipPath: wipe,
    fontFamily:font, backgroundColor:paper, color:ink, fontWeight:850, lineHeight:1.16,
    backgroundImage:sketch ? `repeating-linear-gradient(0deg,transparent 0 ${unit*.062-1}px,#53799828 ${unit*.062-1}px ${unit*.062}px)` : undefined}}>
    {dual && <div style={{position:'absolute',inset:0, background:sketch ? '#FFCB61' : ink,
      clipPath:`polygon(0 0,100% 0,100% ${47*step(0)}%,0 ${52*step(0)}%)`}}/>}
    {!sketch && !dual && <div style={{position:'absolute', right:'-30%', top:'-35%', width:w*1.1,
      aspectRatio:1, background:'radial-gradient(closest-side, #DFFF67, transparent)', opacity:.89,
      transform:`translateY(${travel*14}%)`}}/>}
    {sketch && <div style={{position:'absolute',inset:'0 auto 0 5%',borderLeft:'1px solid #C935244D'}}/>}
    <div style={{position:'absolute',left:'8%',right:'8%',top:'7%',color:topColor,display:'flex',
      alignItems:'center',gap:unit*.026}}>
      <Burst motion={motion} color={topColor} size={unit*.068} sketch={sketch}/>
      <div style={{height:Math.max(1,unit*.003),background:topColor,flex:1,opacity:.65,
        transformOrigin:'left', transform:`scaleX(${step(.16)})`}}/>
      {label && <span style={{fontSize:fitPageType(label,w*.55,h*.085,unit*.052), maxWidth:'55%',
        opacity:step(.1), overflowWrap:'anywhere'}}>{label}</span>}
    </div>
    {dual ? <>
      {rows.map((row,i) => {
        const size = fitPageType(row,w*.79,h*(portrait ? .20:.17),unit*.2);
        return <div key={i} style={{position:'absolute',left:'10%',right:'10%',top:i?(portrait?'64%':'59%'):'30%',
          color:i ? ink : topColor, textAlign:i?'right':'left',fontSize:size,
          transform:`translateY(-50%) translateX(${(i?1:-1)*(1-step(.52*i))*40}%)`}}>
          <Lettering text={row} delay={.15+i*.5} motion={motion} reverse={i===1}/>
        </div>;
      })}
      <div style={{position:'absolute',top:'49.5%',left:'50%',width:unit*.14,aspectRatio:1,borderRadius:'50%',
        background:sketch?red:'#DFFF67',color:sketch?paper:ink, display:'grid',placeItems:'center',
        transform:`translate(-50%,-50%) scale(${step(.44)}) rotate(${(1-step(.44))*-80}deg)`}}>
        <svg width="60%" height="60%" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="5">
          <path d="M6 17 H40 L29 6 M42 31 H8 L19 42"/>
        </svg>
      </div>
    </> : rows.length ? <div style={{position:'absolute',inset:portrait?'19% 9% 21%':'18% 9% 30%',display:'grid',
      gridTemplateRows:`repeat(${rows.length}, minmax(0,1fr))`}}>
      {rows.map((row,i) => {
        const t = i / (rows.length-1);
        return <div key={i} style={{display:'flex',alignItems:'center',gap:w*.053,
          borderBottom:`${Math.max(1,unit*.003)}px solid #0B202B6B`, opacity:step(t*.65),
          transform:`translateX(${(1-step(t*.65))*-15}%)`}}>
          <span style={{fontFamily:'Arial,sans-serif',fontWeight:900,fontSize:unit*.064,
            color:sketch?red:ink}}>{String(i+1).padStart(2,'0')}</span>
          <div style={{fontSize:fitPageType(row,w*.62,h*(portrait ? .49:.42)/rows.length,unit*.125),minWidth:0}}>
            <Lettering text={row} motion={motion} delay={t*.65}/>
          </div>
        </div>;
      })}
    </div> : <div style={{position:'absolute', inset:portrait?'16% 8% 22%':'15% 8% 30%',display:'flex',flexDirection:'column',
      alignItems:'center', justifyContent:'center', transform:`scale(${.98+.035*travel}) rotate(${sketch?-2:0}deg)`}}>
      {number && <div style={{position:'relative',fontSize:Math.min(unit*.44,h*.245),
        fontFamily:'Arial,sans-serif',letterSpacing:'-.065em',paddingRight:'.07em',fontWeight:950,
        color:sketch?red:ink,lineHeight:1, transform:`scale(${.7+.3*step(.08)})`,opacity:step(.08)}}>
        {number}
        <svg viewBox="0 0 240 170" fill="none" style={{position:'absolute',inset:'-7% -15%',width:'130%',height:'114%'}}
          stroke={sketch?ink:'#158F80'} strokeWidth="3" strokeLinecap="round">
          <path d="M192 20 C113 -3 -21 52 14 119 S250 151 226 59 Q221 24 146 27"
            pathLength="1" strokeDasharray="1" strokeDashoffset={1-step(.72)}/>
        </svg>
      </div>}
      {lines.map((line,i) => <div key={i} style={{position:'relative',maxWidth:'100%', textAlign:'center',
        alignSelf:staggered ? (i?'flex-end':'flex-start'):'center',
        color: i ? (sketch ? paper : red) : ink, fontSize:size(line), fontWeight:800, letterSpacing:'.025em',
        marginTop:i || number ? '.14em':0, padding: i ? '0 .11em':0,
        WebkitTextStroke:sketch ? undefined : '.007em currentColor'}}>
        {i>0 && <div style={{position:'absolute',inset:0, background:sketch?red:ink,
          transformOrigin:'left',transform:`rotate(-2deg) scaleX(${step(.4)})`}}/>}
        <div style={{position:'relative'}}>
          <Lettering text={line} motion={motion} delay={i ? .52 : (number ? .38 : .12)} reverse={i===1}/>
        </div>
        {!staggered && <div style={{position:'absolute',top:'99%',left:'2%',right:'2%',fontSize:Math.min(size(line),unit*.105)}}>
          <Stroke color={sketch ? red : ink} progress={step(.9)}/>
        </div>}
      </div>)}
    </div>}
    <div style={{position:'absolute',bottom:portrait?'18%':'28%',left:'8%',right:'8%',height:Math.max(2,unit*.006),
      background:'#09243229'}}>
      <div style={{height:'100%',background:sketch?red:ink,transformOrigin:'left',transform:`scaleX(${travel})`}}/>
    </div>
    <DynamicSubtitles cues={cues} width={w} height={h} onPaper/>
  </div>;
};
