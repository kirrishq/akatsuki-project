import { useEffect, useRef, useState } from 'react'

const src = '/assets/kling_20261127_VIDEO_animate_1829_0.mp4'
const portraitSrc = '/assets/rei-card.jpg'

type IconKind = 'canvas' | 'origin' | 'myth' | 'next'

const features: Array<{ icon: IconKind; title: string; copy: string }> = [
  { icon: 'canvas', title: 'A living canvas', copy: 'Cinematic art that responds to your movement.' },
  { icon: 'origin', title: 'One origin story', copy: 'Every chapter begins with the first crimson ronin.' },
  { icon: 'myth', title: 'Myth meets machine', copy: 'Ancient samurai spirit. A world beyond the human.' },
  { icon: 'next', title: 'The next chapter', copy: 'An art universe, unfolding one story at a time.' },
]

const galleryItems = [
  {
    src: '/assets/nft-gallery/rei-ash.jpg',
    code: 'REI / 001',
    name: 'Ash Veil',
    descriptor: 'The first ember after the dark.',
  },
  {
    src: '/assets/nft-gallery/rei-red-tide.jpg',
    code: 'REI / 002',
    name: 'Red Tide',
    descriptor: 'A blade drawn beneath the eclipse.',
  },
  {
    src: '/assets/nft-gallery/rei-moon-sentinel.jpg',
    code: 'REI / 003',
    name: 'Moon Sentinel',
    descriptor: 'The guardian keeps watch at the edge of dawn.',
  },
  {
    src: '/assets/nft-gallery/rei-blood-oath.jpg',
    code: 'REI / 004',
    name: 'Blood Oath',
    descriptor: 'One promise. One unbroken line.',
  },
  {
    src: '/assets/nft-gallery/rei-digital-ghost.jpg',
    code: 'REI / 005',
    name: 'Digital Ghost',
    descriptor: 'A soul moving through the machine.',
  },
  {
    src: '/assets/nft-gallery/rei-winter.jpg',
    code: 'REI / 006',
    name: 'Winter Rei',
    descriptor: 'Stillness before the next strike.',
  },
  {
    src: '/assets/nft-gallery/rei-red-tide.jpg',
    code: 'REI / 007',
    name: 'Crimson Trace',
    descriptor: 'A red signal burning through the archive.',
  },
  {
    src: '/assets/nft-gallery/rei-moon-sentinel.jpg',
    code: 'REI / 008',
    name: 'Night Watch',
    descriptor: 'The last guard beneath a silent moon.',
  },
  {
    src: '/assets/nft-gallery/rei-digital-ghost.jpg',
    code: 'REI / 009',
    name: 'Zero Signal',
    descriptor: 'A memory refusing to disappear.',
  },
  {
    src: '/assets/nft-gallery/rei-ash.jpg',
    code: 'REI / 010',
    name: 'Last Light',
    descriptor: 'The dawn waits inside the blade.',
  },
] as const

type GalleryMode = 'strip' | 'grid'
type GalleryPalette = 'mono' | 'red' | 'green' | 'yellow' | 'blue'

const crossSrc = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261119_115952_fb332608-6f05-451c-9416-bbba87baffce.mp4'

const mod = (value: number, length: number) => ((value % length) + length) % length
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

const randomGalleryCode = () => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const block = (length: number) => Array.from({ length }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('')
  return `${block(2 + Math.round(Math.random()))} ${block(3 + Math.round(Math.random()))}`
}

function AnimatedIcon({ kind }: { kind: IconKind }) {
  if (kind === 'canvas') {
    return (
      <svg className="feature-icon" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 4.5 28.2 19.8 43.5 24l-15.3 4.2L24 43.5l-4.2-15.3L4.5 24l15.3-4.2L24 4.5Z" fill="none" stroke="currentColor" strokeWidth="1.8">
          <animateTransform attributeName="transform" type="rotate" values="0 24 24;10 24 24;0 24 24" dur="2.8s" repeatCount="indefinite" />
        </path>
        <circle cx="24" cy="24" r="3" fill="currentColor">
          <animate attributeName="r" values="3;4.5;3" dur="2.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    )
  }

  if (kind === 'origin') {
    return (
      <svg className="feature-icon" viewBox="0 0 48 48" aria-hidden="true">
        <path d="m24 4 20 20-20 20L4 24 24 4Z" fill="none" stroke="currentColor" strokeWidth="1.8">
          <animateTransform attributeName="transform" type="rotate" values="0 24 24;-12 24 24;0 24 24" dur="3.2s" repeatCount="indefinite" />
        </path>
        <path d="m24 13 11 11-11 11-11-11 11-11Z" fill="currentColor" opacity=".18">
          <animate attributeName="opacity" values=".18;.55;.18" dur="3.2s" repeatCount="indefinite" />
        </path>
      </svg>
    )
  }

  if (kind === 'myth') {
    return (
      <svg className="feature-icon" viewBox="0 0 48 48" aria-hidden="true">
        <g>
          <circle cx="24" cy="24" r="5" fill="currentColor" />
          <path d="M24 4v11M24 33v11M4 24h11M33 24h11M9.9 9.9l7.8 7.8M30.3 30.3l7.8 7.8M38.1 9.9l-7.8 7.8M17.7 30.3l-7.8 7.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <animateTransform attributeName="transform" type="rotate" values="0 24 24;45 24 24;90 24 24" dur="4s" repeatCount="indefinite" />
        </g>
      </svg>
    )
  }

  return (
    <svg className="feature-icon" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M7 17h9l3-7 5 7 5-7 3 7h9l-5 7v13H12V24l-5-7Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <animateTransform attributeName="transform" type="translate" values="0 1;0 -1;0 1" dur="2.6s" repeatCount="indefinite" />
      </path>
      <path d="M16 37h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <animate attributeName="opacity" values=".35;1;.35" dur="2.6s" repeatCount="indefinite" />
      </path>
    </svg>
  )
}

export default function Nft() {
  const ref = useRef<HTMLVideoElement>(null)
  const galleryRef = useRef<HTMLElement>(null)
  const crossRef = useRef<HTMLVideoElement>(null)
  const galleryTarget = useRef(4)
  const galleryPosition = useRef(4)
  const pointerX = useRef<number | null>(null)
  const galleryDragged = useRef(false)
  const settledGalleryIndex = useRef(4)
  const scrambleFrame = useRef(0)
  const [selectedPiece, setSelectedPiece] = useState<(typeof galleryItems)[number] | null>(null)
  const [galleryPos, setGalleryPos] = useState(4)
  const [galleryMode, setGalleryMode] = useState<GalleryMode>('strip')
  const [galleryPalette, setGalleryPalette] = useState<GalleryPalette>('red')
  const [galleryReveal, setGalleryReveal] = useState(0)
  const [galleryTitle, setGalleryTitle] = useState<string>(galleryItems[4].name)

  useEffect(() => {
    const v = ref.current!
    let prev: number | null = null
    let target = 0
    let busy = false
    let frameId = 0
    let direction: 1 | -1 = -1
    let pauseUntil = 0
    let lastFrame = 0
    let mobileStartReady = false
    let playbackUnlockPending = false
    let playbackUnlocked = false
    const turnLead = 0.2
    const turnPause = 300
    const touchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches || navigator.maxTouchPoints > 0 || window.innerWidth <= 800

    const seek = () => {
      if (busy || !Number.isFinite(v.duration) || Math.abs(v.currentTime - target) < 0.015) return
      busy = true
      v.currentTime = target
    }

    const done = () => {
      busy = false
      seek()
    }

    const move = (e: MouseEvent) => {
      if (prev !== null && Number.isFinite(v.duration)) {
        target = Math.max(0, Math.min(v.duration - 0.03, target + ((e.clientX - prev) / innerWidth) * 0.8 * v.duration))
        seek()
      }
      prev = e.clientX
    }

    const reverseFromEnd = (now: number) => {
      if (!touchDevice || !Number.isFinite(v.duration)) return
      v.pause()
      v.autoplay = false
      v.currentTime = Math.max(0, v.duration - turnLead)
      direction = -1
      pauseUntil = now + turnPause
      lastFrame = now
    }

    const mobileLoop = (now: number) => {
      if (!touchDevice) return

      if (Number.isFinite(v.duration) && v.readyState >= HTMLMediaElement.HAVE_METADATA) {
        if (!lastFrame) lastFrame = now

        if (!mobileStartReady) {
          v.pause()
          const startAt = Math.max(0, v.duration - turnLead)
          if (Math.abs(v.currentTime - startAt) > 0.02) {
            v.currentTime = startAt
            lastFrame = now
          } else {
            mobileStartReady = true
            direction = -1
            lastFrame = now
          }
        } else if (now < pauseUntil) {
          lastFrame = now
        } else if (direction === 1) {
          const delta = Math.min((now - lastFrame) / 1000, 0.1)
          lastFrame = now
          const next = v.currentTime + delta
          if (next >= v.duration - turnLead || v.ended) reverseFromEnd(now)
          else {
            v.pause()
            v.currentTime = next
          }
        } else {
          const delta = Math.min((now - lastFrame) / 1000, 0.1)
          lastFrame = now
          const next = v.currentTime - delta
          if (next <= 0.02) {
            v.pause()
            v.currentTime = 0
            direction = 1
            pauseUntil = now + turnPause
          } else {
            v.currentTime = next
          }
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
      else {
        playbackUnlocked = true
        playbackUnlockPending = false
      }
      startMobileLoop()
    }

    if (!touchDevice) {
      v.autoplay = false
      v.pause()
      window.addEventListener('mousemove', move)
      v.addEventListener('seeked', done)
    } else {
      v.autoplay = false
      v.addEventListener('loadedmetadata', startMobileLoop)
      v.addEventListener('canplay', unlockMobilePlayback)
      v.addEventListener('touchstart', unlockMobilePlayback, { passive: true })
      unlockMobilePlayback()
    }

    return () => {
      if (!touchDevice) {
        window.removeEventListener('mousemove', move)
        v.removeEventListener('seeked', done)
      }
      v.removeEventListener('loadedmetadata', startMobileLoop)
      v.removeEventListener('canplay', unlockMobilePlayback)
      v.removeEventListener('touchstart', unlockMobilePlayback)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  useEffect(() => {
    if (!selectedPiece) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPiece(null)
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [selectedPiece])

  useEffect(() => {
    let frame = 0
    let lastTime = performance.now()
    const tick = () => {
      const now = performance.now()
      const dt = Math.min(2, (now - lastTime) / 33.333)
      lastTime = now
      const delta = galleryTarget.current - galleryPosition.current
      if (Math.abs(delta) > 0.001) {
        const easing = 1 - Math.pow(1 - 0.12, dt)
        galleryPosition.current += delta * easing
        setGalleryPos(galleryPosition.current)
        settledGalleryIndex.current = -1
        scrambleFrame.current += 1
        if (scrambleFrame.current % 3 === 0) setGalleryTitle(randomGalleryCode())
      } else {
        const index = mod(Math.round(galleryPosition.current), galleryItems.length)
        if (settledGalleryIndex.current !== index) {
          settledGalleryIndex.current = index
          setGalleryTitle(galleryItems[index].name)
        }
      }

      if (crossRef.current) {
        crossRef.current.playbackRate = Math.max(0.65, Math.min(2.8, 0.65 + Math.abs(delta) * 0.7))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const moveGallery = (amount: number) => {
    galleryTarget.current += amount
  }

  const galleryActiveIndex = mod(Math.round(galleryPos), galleryItems.length)

  useEffect(() => {
    setGalleryReveal((value) => value + 1)
  }, [galleryActiveIndex])

  const handleGalleryPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    pointerX.current = event.clientX
    galleryDragged.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleGalleryPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (pointerX.current === null) return
    const delta = event.clientX - pointerX.current
    if (Math.abs(delta) > 3) {
      galleryDragged.current = true
      const width = galleryRef.current?.getBoundingClientRect().width || window.innerWidth
      moveGallery((-delta / width) * 6.16)
      pointerX.current = event.clientX
    }
  }

  const handleGalleryPointerUp = () => {
    pointerX.current = null
  }

  return (
    <main className="nft">
      <section className="nft-hero" id="top">
        <video ref={ref} src={src} autoPlay muted playsInline preload="auto" />
        <div className="shade" />
        <header>
          <a className="logo" href="#top">✥ AKATSUKI<sup>®</sup></a>
          <nav><a href="#top">Collection</a><a href="#legend">The legend</a><a href="#genesis">Genesis</a></nav>
          <a className="pill" href="#genesis">Explore genesis</a>
        </header>
        <div className="hero-copy">
          <div className="kicker">A DIGITAL LEGEND. REBORN.</div>
          <h1>THE LAST<br /><b>CRIMSON</b><br />RONIN.</h1>
          <div className="intro">
            <p>Meet Rei. The last guardian of a forgotten world.<br />A soul forged in silence. A legend written on-chain.</p>
            <span>暁<br />零</span>
          </div>
          <a className="pill" href="#legend">Enter the legend</a>
        </div>
        <aside>
          <div className="kicker">GENESIS CHARACTER — 001</div>
          <h3>One warrior.<br />An eternal story.</h3>
          <p>Digital art at the edge of<br />myth and machine.</p>
        </aside>
        <div className="hero-foot"><span>MOVE YOUR CURSOR TO SHIFT THE STORY</span><a href="#legend">SCROLL TO DISCOVER ↓</a><span>01 — 03</span></div>
      </section>

      <section className="nft-legend" id="legend">
        <div className="portrait">
          <img src={portraitSrc} alt="Rei, the crimson ronin" />
          <div>REI / 零 <span>THE ZERO THAT REMAINED.</span></div>
        </div>
        <div className="legend-text">
          <h2>Born from ashes.<br />Built for <em>eternity.</em></h2>
          <p className="lead">When the last sun went dark, the machines erased every name. One warrior kept his own.</p>
          <p className="story">Rei — “zero” — crossed the fields of crimson lilies with a broken blade and a single memory: the dawn would return. Beneath his woven hat, a red light still burns. Not a weapon. A promise.</p>
          <div className="features">
            {features.map(({ icon, title, copy }) => (
              <div key={title}>
                <AnimatedIcon kind={icon} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={galleryRef}
        className={`nft-gallery nft-gallery--${galleryPalette}`}
        id="gallery"
        aria-labelledby="gallery-title"
        tabIndex={0}
        onWheel={(event) => {
          event.preventDefault()
          const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
          moveGallery(delta * 0.0024 * (window.innerWidth < 760 ? 2 : 1))
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') moveGallery(1)
          if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') moveGallery(-1)
          if (event.key === 'Enter') setSelectedPiece(galleryItems[galleryActiveIndex])
        }}
        onPointerDown={handleGalleryPointerDown}
        onPointerMove={handleGalleryPointerMove}
        onPointerUp={handleGalleryPointerUp}
        onPointerCancel={handleGalleryPointerUp}
      >
        <div className="nft-gallery-rim" aria-hidden="true"><i /><i /><i /></div>
        <div className="nft-gallery-microcopy">
          <strong>REI.ARCHIVE</strong>
          <span>Ten fragments of one digital legend.<br />Drag or scroll to move through the collection.</span>
        </div>
        <div className="nft-gallery-view-toggle" role="group" aria-label="Gallery view">
          <button type="button" className={galleryMode === 'strip' ? 'is-active' : ''} onClick={() => setGalleryMode('strip')}>LIST</button>
          <span>/</span>
          <button type="button" className={galleryMode === 'grid' ? 'is-active' : ''} onClick={() => setGalleryMode('grid')}>GRID</button>
        </div>
        <div className="nft-gallery-mark" aria-hidden="true">
          <svg viewBox="0 0 40 48"><path d="M20 2v12m-8-5h16M20 14v7m-12 0h24M20 21v6m-7 6h14M20 27v17m-7 0 4-5m10 5-4-5" /><circle cx="20" cy="30" r="7" /><circle cx="20" cy="30" r="2.4" /></svg>
          <span>零</span>
        </div>
        <span className="nft-gallery-about">AKATSUKI NFT STUDY</span>

        <div className={`nft-gallery-stage nft-gallery-stage--${galleryMode}`} aria-label="Rei NFT collection">
          {galleryItems.map((piece, index) => {
            let distance = index - galleryPos
            distance = mod(distance + galleryItems.length / 2, galleryItems.length) - galleryItems.length / 2
            const absoluteDistance = Math.abs(distance)
            const mobile = window.innerWidth < 760
            const normalizedDistance = absoluteDistance * 0.1786 * (mobile ? 1.6 : 1)
            const top = (mobile ? 26 : 21.7) - 3 * smoothstep(0.3, 0.45, normalizedDistance)
            const bottom = (mobile ? 60 : 65.9) - 13.5 * smoothstep(0.12, 0.39, normalizedDistance)
            const cardStyle = galleryMode === 'strip'
              ? {
                  left: `calc(50% + ${distance * (mobile ? 33 : 17.86)}vw)`,
                  top: `${top}%`,
                  height: `${Math.max(8, bottom - top)}%`,
                  transform: 'translateX(-50%)',
                  zIndex: 20 - Math.round(absoluteDistance),
                  opacity: absoluteDistance > 4.8 ? 0 : 1,
                }
                : undefined
            return (
              <button
                key={piece.code}
                type="button"
                className={`nft-gallery-card ${galleryActiveIndex === index ? 'is-active' : ''}`}
                style={cardStyle}
                onClick={() => {
                  if (galleryDragged.current) {
                    galleryDragged.current = false
                    return
                  }
                  galleryTarget.current += distance
                  setSelectedPiece(piece)
                }}
                aria-label={`Open ${piece.name}, ${piece.code}`}
              >
                <span className="nft-gallery-card-label">{piece.name}</span>
                <span className="nft-gallery-card-image">
                  <img src={piece.src} alt={`${piece.name}, a Rei collectible`} loading={index < 6 ? 'eager' : 'lazy'} />
                  <span className="nft-gallery-glitch" key={`${galleryReveal}-${piece.code}`} aria-hidden="true">
                    {Array.from({ length: 35 }, (_, block) => <i key={block} style={{ animationDelay: `${((index * 11 + block * 7) % 35) * 12}ms` }} />)}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="nft-gallery-cross"
          aria-label="Jump through the Rei archive"
          onClick={() => moveGallery(3 + Math.floor(Math.random() * 4))}
        >
          <video ref={crossRef} src={crossSrc} autoPlay muted loop playsInline crossOrigin="anonymous" />
        </button>
        <h2 className="nft-gallery-title" id="gallery-title">{galleryTitle}</h2>
        <div className="nft-gallery-rule"><i style={{ left: `${(galleryActiveIndex / (galleryItems.length - 1)) * 100}%` }} /></div>
        <span className="nft-gallery-footer-copy">EXPERIMENTS / REI</span>
        <span className="nft-gallery-footer-brand">AKATSUKI</span>
        <div className="nft-gallery-palette" aria-label="Gallery palette">
          {(['mono', 'red', 'green', 'yellow', 'blue'] as GalleryPalette[]).map((palette) => (
            <button
              key={palette}
              type="button"
              className={galleryPalette === palette ? 'is-active' : ''}
              aria-label={`Use ${palette} palette`}
              aria-pressed={galleryPalette === palette}
              onClick={() => setGalleryPalette(palette)}
            >{galleryPalette === palette ? '▪ ' : ''}{palette}</button>
          ))}
        </div>
      </section>

      <section className="nft-genesis" id="genesis">
        <div className="genesis-head">
          <div><h2>A small beginning.<br /><em>A boundless world.</em></h2></div>
          <p>Before the collection, there was a character.<br />This is where his story starts.</p>
        </div>
        <div className="cards">
          <article><div className="seal">零</div><label>THE FIRST GUARDIAN</label><strong>REI<small>001</small></strong><p>One original character. An unfolding mythology.</p></article>
          <article><div className="tiers"><div>● ASH <small>The forgotten</small></div><div>● EMBER <small>The awakened</small></div><div>● CRIMSON <small>The eternal</small></div></div><label>PROPOSED ART DIRECTIONS</label><strong>3 WORLDS</strong><p>Three chapters of the same soul.</p></article>
          <div className="stack"><article><label>THE UNIVERSE</label><strong>AKATSUKI</strong><p>暁 — the first light after darkness.</p></article><article><label>● RELEASE STATUS</label><strong className="status">In the making ↗</strong><p>Concept stage · Mint date & supply TBA.</p></article></div>
        </div>
        <footer><a className="logo" href="#top">✥ AKATSUKI®</a><p>A fictional world. An original digital art concept.</p><a href="#top">Back to the dawn ↑</a></footer>
      </section>

      {selectedPiece && (
        <div
          className="nft-gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPiece.name} details`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedPiece(null)
          }}
        >
          <div className="nft-gallery-modal-card">
            <button type="button" className="nft-gallery-modal-close" onClick={() => setSelectedPiece(null)} aria-label="Close artwork details">Close <span>×</span></button>
            <div className="nft-gallery-modal-art">
              <img src={selectedPiece.src} alt={`${selectedPiece.name}, a Rei collectible`} />
              <span className="nft-gallery-glitch" aria-hidden="true">
                {Array.from({ length: 35 }, (_, block) => <i key={block} style={{ animationDelay: `${(block * 9) % 350}ms` }} />)}
              </span>
            </div>
            <div className="nft-gallery-modal-copy">
              <p>{selectedPiece.code}</p>
              <h2>{selectedPiece.name}</h2>
              <span>{selectedPiece.descriptor}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
