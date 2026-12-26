'use client';
import React, {useEffect, useRef, useState} from 'react';
import {observePanels, depth, step, swipe} from './motion.mjs';

const Active = React.createContext(true);
const Motion = React.createContext(false);
export function Deck({panels, brand, language, labels={}}) {
  const root=useRef(null);
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const [reduced,setReduced]=useState(true);
  const ids=panels.map(p=>p.id).join(' ');
  useEffect(()=>observePanels(root.current,setActive),[ids]);
  useEffect(()=>{
    const query=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setReduced(query.matches);
    sync(); query.addEventListener('change',sync);
    return ()=>query.removeEventListener('change',sync);
  },[]);
  return <Motion.Provider value={paused||reduced}>
    <div className="zp" ref={root} data-paused={paused||reduced} data-dark={!!panels[active]?.dark}>
      <header className="zp-bar">
        {!reduced && <button onClick={()=>setPaused(!paused)} aria-label={paused?labels.resume||'Resume motion':labels.pause||'Pause motion'}>{paused?'▶':'Ⅱ'}</button>}
        <a href={'#'+(panels[0]?.id||'')}>{brand}</a>
        {language}
      </header>
      <nav aria-label={labels.nav||'Sections'}>{panels.map((p,i)=>
        <a key={p.id} href={'#'+p.id} aria-label={p.label} aria-current={i===active?'location':undefined}><span>{p.label}</span></a>)}</nav>
      {panels.map((p,i)=><section key={p.id} id={p.id} data-panel={p.tone||'paper'} aria-label={p.label}>
        <div className="zp-face"><div className="zp-wrap"><Active.Provider value={i===active}>{p.content}</Active.Provider></div></div>
      </section>)}
    </div>
  </Motion.Provider>;
}

function Film({clip, enabled, sound=false, progress, videoRef, preview=false}) {
  const local=useRef(null), ref=videoRef||local;
  const stop=React.useContext(Motion);
  const [blocked,setBlocked]=useState(false);
  useEffect(()=>{
    const video=ref.current;
    if(!video)return;
    function update(){
      video.muted=!sound||!!clip.silent;
      if (!enabled || document.hidden) video.muted=true;
      if(enabled && !stop && !document.hidden){
        video.play().then(()=>setBlocked(false)).catch(e=>{if(e.name!=='AbortError') setBlocked(true)});
      } else video.pause();
    }
    update(); document.addEventListener('visibilitychange',update);
    return ()=>{document.removeEventListener('visibilitychange',update); video.pause(); video.muted=true};
  },[enabled,stop,sound,clip.src,clip.silent,ref]);
  return <video ref={ref} src={clip.src} poster={clip.poster} aria-label={clip.title}
    playsInline loop={preview||!!clip.loop} muted={!sound||!!clip.silent} controls={!preview && enabled && (blocked||stop)}
    onClick={e=>{if(enabled && !preview && !e.currentTarget.controls)clip.onToggle?.()}}
    preload={enabled?'metadata':'none'} onTimeUpdate={e=>{const v=e.currentTarget; if(progress) progress(v.currentTime/v.duration||0)}}>
    {clip.captions && <track default kind="captions" src={clip.captions} srcLang={clip.lang}/>}
  </video>;
}
function useVisible(ref) {
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const io=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0});
    io.observe(ref.current);return ()=>io.disconnect();
  },[ref]);
  const active=React.useContext(Active);
  return visible && active;
}
export function Collage({portrait,alt,badge,clips=[]}) {
  const root=useRef(null), visible=useVisible(root);
  return <div className="zp-scene" ref={root}>
    <img src={portrait} alt={alt}/>{badge&&<b>{badge}</b>}
    {clips.slice(0,3).map((c,i)=><figure key={c.src} data-frame={i}>
      <Film clip={c} enabled={visible} preview/><figcaption>{c.title}</figcaption>
    </figure>)}
  </div>;
}
export function Reels({clips,labels={}}) {
  const stop=React.useContext(Motion);
  const root=useRef(null), video=useRef(null), start=useRef(null), dragged=useRef(false);
  const [index,setIndex]=useState(0), [sound,setSound]=useState(false), [progress,setProgress]=useState(0), [playing,setPlaying]=useState(false);
  const visible=useVisible(root);
  const current=step(index,0,clips.length);
  const selected=clips[current];
  useEffect(()=>{ if(!visible)setSound(false) },[visible]);
  function select(i){setIndex(i);setSound(false);setProgress(0)}
  function move(d){select(step(current,d,clips.length))}
  function togglePlay(){ const el=video.current; if(!el)return; if(el.paused)el.play().catch(()=>{el.controls=true});else el.pause(); }
  useEffect(()=>{const el=video.current;if(!el)return;const sync=()=>setPlaying(!el.paused);sync();el.addEventListener('play',sync);el.addEventListener('pause',sync);return()=>{el.removeEventListener('play',sync);el.removeEventListener('pause',sync)}},[current,visible,stop]);
  return <div className="zp-reels" ref={root} tabIndex={0} role="region" aria-label={labels.gallery||'Videos'}
    onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault(); move((e.key==='ArrowRight'?1:-1)*(getComputedStyle(root.current).direction==='rtl'?-1:1));
    }}}>
    <div className="zp-stage" onPointerDown={e=>{
      dragged.current=false; start.current=[e.clientX,e.clientY];
      if(e.target.tagName==='BUTTON')e.target.setPointerCapture(e.pointerId);
    }} onPointerCancel={()=>{start.current=null}} onPointerUp={e=>{
      if(!start.current)return;
      const x=e.clientX-start.current[0],y=e.clientY-start.current[1]; start.current=null;
      dragged.current=Math.hypot(x,y)>8;
      const delta=swipe(x,y); if(delta)move(delta*(getComputedStyle(root.current).direction==='rtl'?-1:1));
    }} onClickCapture={e=>{if(dragged.current&&e.detail){e.stopPropagation();dragged.current=false}}}>
      {clips.map((clip,i)=>{
        const d=i-current, wide=clip.wide, focus=d===0;
        if(Math.abs(d)>2)return null;
        return <div className="zp-frame" data-wide={!!wide} data-focus={focus} key={clip.src}
          style={{...depth(d),insetInlineStart:'calc(50% + '+d+' * '+(selected.wide?'var(--wide-space)':'var(--space)')+')'}}>
          <Film clip={{...clip,onToggle:()=>clip.silent?togglePlay():setSound(s=>!s)}} enabled={focus&&visible} sound={focus&&visible&&sound}
            videoRef={focus?video:undefined} progress={focus?setProgress:undefined}/>
          <span>{clip.title}</span><small>{clip.duration}</small>
          {focus ? <>
            {clip.silent?<button hidden={stop} className="demo-play" aria-label={labels.play||'Play or pause clip'} aria-pressed={playing} onClick={togglePlay}>{playing?'Ⅱ':'▶'}</button>:<button hidden={stop} className="zp-sound" aria-label={sound?labels.mute||'Mute':labels.unmute||'Enable sound'} onClick={()=>setSound(!sound)}>{sound?'🔊':'🔇'}</button>}
            {wide&&<button className="zp-full" aria-label={labels.full||'Full screen'} onClick={()=>{
              const el=video.current;
              if(el?.requestFullscreen)el.requestFullscreen().catch(()=>{el.controls=true});
              else if(el?.webkitEnterFullscreen)el.webkitEnterFullscreen();
              else if(el)el.controls=true;
            }}>⛶</button>}
            <i style={{width:progress*100+'%'}}/>
          </>:<button className="zp-select" aria-label={clip.title} onClick={()=>select(i)}/>}
        </div>
      })}
    </div>
    {selected&&<div key={selected.src} className="zp-caption" aria-live="polite"><h3>{selected.title}</h3>{selected.description}</div>}
    <div className="zp-dots">{labels.previous&&<button className="zp-arrow" aria-label={labels.previous} disabled={current===0} onClick={()=>move(-1)}>‹</button>}{clips.map((c,i)=><button key={c.src} onClick={()=>select(i)} aria-current={i===current?'true':undefined} aria-label={c.title}/>) }{labels.next&&<button className="zp-arrow" aria-label={labels.next} disabled={current===clips.length-1} onClick={()=>move(1)}>›</button>}</div>
  </div>;
}
export function Compare({before,after,label,raw='Raw',edited='Edited',ratio='16/9'}) {
  const [value,setValue]=useState(50);
  return <div className="zp-compare" dir="ltr" style={{aspectRatio:ratio,'--split':value+'%'}}>
    <img src={after} alt={edited+' · '+label}/><img src={before} alt={raw+' · '+label}/>
    <span>{raw}</span><span>{edited}</span><i aria-hidden="true"/>
    <input type="range" aria-label={label} value={value} onChange={e=>setValue(+e.target.value)}/>
  </div>;
}
export function Project({href,desktop,phone,title,note,children,action,pan=false}) {
  return <article className="zp-card" onPointerMove={e=>{
    if(e.pointerType!=='mouse')return;
    const t=e.currentTarget,r=t.getBoundingClientRect();
    t.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*8+'deg');
    t.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*8+'deg');
  }} onPointerLeave={e=>{for(const k of ['--x','--y'])e.currentTarget.style.removeProperty(k)}}>
    <div className="zp-mock"><div><img data-pan={pan} src={desktop} alt="" loading="lazy"/></div>
      {phone&&<img src={phone} alt="" loading="lazy"/>}</div>
    <em>{note}</em><h3>{title}</h3>{children}<a href={href}>{action||title} ↗</a>
  </article>;
}
export function Ticker({items,reverse=false}) {
  return <div className="zp-ticker" data-reverse={reverse}><div>{[0,1].map(n=>
    <div key={n} aria-hidden={!!n}>{items.map((label,i)=><span key={i}>{label}</span>)}</div>)}</div></div>;
}

export function Name({text}) {
  let offset=0;
  return <h1 aria-label={text}>{text.split(/(\s+)/).map((word,i)=>{
    if(!word.trim())return word;
    // Keep joining scripts and combining marks intact.
    const parts=/^[a-zA-ZÀ-ÿ0-9'-]+$/.test(word)?Array.from(word):[word];
    return <span className="zp-word" aria-hidden="true" key={i}>{parts.map((c,j)=>
      <span key={j} style={{animationDelay:(350+35*offset++)+'ms'}}>{c}</span>)}</span>;
  })}</h1>;
}
export function ContactRow({label,value,copy='Copy',done='Copied',fallback='Select and copy the text'}) {
  const [status,setStatus]=useState('');
  useEffect(()=>{if(status){const id=setTimeout(()=>setStatus(''),2400);return ()=>clearTimeout(id)}},[status]);
  return <div className="zp-contact"><div><small>{label}</small><strong>{value}</strong>
    <span role="status">{status}</span></div><button onClick={async()=>{
      try{await navigator.clipboard.writeText(value);setStatus(done)}catch{setStatus(fallback)}
    }}>{copy}</button></div>;
}
