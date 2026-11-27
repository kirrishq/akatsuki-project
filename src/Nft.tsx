import { useEffect, useRef } from 'react'
const src = '/assets/kling_20261127_VIDEO_animate_1829_0.mp4'
const portraitSrc = '/assets/rei-card.jpg'
export default function Nft() {
 const ref = useRef<HTMLVideoElement>(null)
 useEffect(() => {
 const v = ref.current!; let prev: number | null = null; let target = 0; let busy = false; let frameId = 0; let direction: 1 | -1 = -1; let pauseUntil = 0; let lastFrame = 0; let mobileStartReady = false; let playbackUnlockPending = false; let playbackUnlocked = false; const turnLead = .2; const turnPause = 300
 const touchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches || navigator.maxTouchPoints > 0 || window.innerWidth <= 800
 const seek = () => { if (busy || !Number.isFinite(v.duration) || Math.abs(v.currentTime-target)<.015) return; busy=true; v.currentTime=target }
 const done = () => {busy=false; seek()}
 const move = (e: MouseEvent) => {if(prev!==null && Number.isFinite(v.duration)) {target=Math.max(0,Math.min(v.duration-.03,target+(e.clientX-prev)/innerWidth*.8*v.duration));seek()} prev=e.clientX}
 const reverseFromEnd = (now: number) => { if (!touchDevice || !Number.isFinite(v.duration)) return; v.pause(); v.autoplay = false; v.currentTime = Math.max(0, v.duration - turnLead); direction = -1; pauseUntil = now + turnPause; lastFrame = now }
 const mobileLoop = (now: number) => {
  if (!touchDevice) return
  if (Number.isFinite(v.duration) && v.readyState >= HTMLMediaElement.HAVE_METADATA) {
   if (!lastFrame) lastFrame = now
   if (!mobileStartReady) {
    v.pause()
    const startAt = Math.max(0, v.duration - turnLead)
    if (Math.abs(v.currentTime - startAt) > .02) { v.currentTime = startAt; lastFrame = now }
    else { mobileStartReady = true; direction = -1; lastFrame = now }
   } else if (now < pauseUntil) lastFrame = now
   else if (direction === 1) {
    const delta = Math.min((now - lastFrame) / 1000, .1)
    lastFrame = now
    const next = v.currentTime + delta
    if (next >= v.duration - turnLead || v.ended) reverseFromEnd(now)
    else { v.pause(); v.currentTime = next }
   } else {
    const delta = Math.min((now - lastFrame) / 1000, .1)
    lastFrame = now
    const next = v.currentTime - delta
    if (next <= .02) { v.pause(); v.currentTime = 0; direction = 1; pauseUntil = now + turnPause }
    else v.currentTime = next
   }
  }
  frameId = requestAnimationFrame(mobileLoop)
 }
 const startMobileLoop = () => {
  if (!touchDevice || frameId) return
  frameId = requestAnimationFrame(mobileLoop)
 }
 const unlockMobilePlayback = () => {
  if (!touchDevice || playbackUnlockPending || playbackUnlocked) return
  playbackUnlockPending = true
  v.muted = true
  const playAttempt = v.play()
  if (playAttempt) playAttempt.then(() => { v.pause(); playbackUnlocked = true }).catch(() => { playbackUnlockPending = false })
  else { playbackUnlocked = true; playbackUnlockPending = false }
  startMobileLoop()
 }
 if (!touchDevice) { v.autoplay = false; v.pause(); window.addEventListener('mousemove',move) }
 else v.autoplay = false
 if (!touchDevice) v.addEventListener('seeked',done)
 if (touchDevice) {
  v.addEventListener('loadedmetadata',startMobileLoop)
  v.addEventListener('canplay',unlockMobilePlayback)
  v.addEventListener('touchstart',unlockMobilePlayback,{passive:true})
  unlockMobilePlayback()
 }
 return()=>{if (!touchDevice) { window.removeEventListener('mousemove',move); v.removeEventListener('seeked',done) } v.removeEventListener('loadedmetadata',startMobileLoop);v.removeEventListener('canplay',unlockMobilePlayback);v.removeEventListener('touchstart',unlockMobilePlayback);if (frameId) cancelAnimationFrame(frameId)}
 },[])
 return <main className="nft"><section className="nft-hero" id="top"><video ref={ref} src={src} autoPlay muted playsInline preload="auto"/><div className="shade"/><header><a className="logo" href="#top">✥ AKATSUKI<sup>®</sup></a><nav><a href="#top">Collection</a><a href="#legend">The legend</a><a href="#genesis">Genesis</a></nav><a className="pill" href="#genesis">Explore genesis ↗</a></header><div className="hero-copy"><div className="kicker">● A DIGITAL LEGEND. REBORN.</div><h1>THE LAST<br/><b>CRIMSON</b><br/>RONIN.</h1><div className="intro"><span>暁<br/>零</span><p>Meet Rei. The last guardian of a forgotten world.<br/>A soul forged in silence. A legend written on-chain.</p></div><a className="pill" href="#legend">Enter the legend <span>↗</span></a></div><aside><div className="kicker">● GENESIS CHARACTER — 001</div><h3>One warrior.<br/>An eternal story.</h3><p>Digital art at the edge of<br/>myth and machine.</p></aside><div className="hero-foot"><span>MOVE YOUR CURSOR TO SHIFT THE STORY</span><a href="#legend">SCROLL TO DISCOVER ↓</a><span>01 — 03</span></div></section><section className="nft-legend" id="legend"><div className="portrait"><img src={portraitSrc} alt="Rei, the crimson ronin"/><div>REI / 零 <span>THE ZERO THAT REMAINED.</span></div></div><div className="legend-text"><div className="section-tag">— <i/> The legend of Rei</div><h2>Born from ashes.<br/>Built for <em>eternity.</em></h2><p className="lead">When the last sun went dark, the machines erased every name. One warrior kept his own.</p><p className="story">Rei — “zero” — crossed the fields of crimson lilies with a broken blade and a single memory: the dawn would return. Beneath his woven hat, a red light still burns. Not a weapon. A promise.</p><div className="features">{[['✧','A living canvas','Cinematic art that responds to your movement.'],['◈','One origin story','Every chapter begins with the first crimson ronin.'],['✳','Myth meets machine','Ancient samurai spirit. A world beyond the human.'],['♜','The next chapter','An art universe, unfolding one story at a time.']].map(([icon,title,copy])=><div key={title}><span>{icon}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></div></section><section className="nft-genesis" id="genesis"><div className="genesis-head"><div><div className="section-tag">— <i/> The genesis</div><h2>A small beginning.<br/><em>A boundless world.</em></h2></div><p>Before the collection, there was a character.<br/>This is where his story starts.</p></div><div className="cards"><article><div className="seal">零</div><label>THE FIRST GUARDIAN</label><strong>REI<small>001</small></strong><p>One original character. An unfolding mythology.</p></article><article><div className="tiers"><div>● ASH <small>The forgotten</small></div><div>● EMBER <small>The awakened</small></div><div>● CRIMSON <small>The eternal</small></div></div><label>PROPOSED ART DIRECTIONS</label><strong>3 WORLDS</strong><p>Three chapters of the same soul.</p></article><div className="stack"><article><label>THE UNIVERSE</label><strong>AKATSUKI</strong><p>暁 — the first light after darkness.</p></article><article><label>● RELEASE STATUS</label><strong className="status">In the making ↗</strong><p>Concept stage · Mint date · supply TBA.</p></article></div></div><footer><a className="logo" href="#top">✥ AKATSUKI®</a><p>A fictional world. An original digital art concept.</p><a href="#top">Back to the dawn ↑</a></footer></section></main>
}
