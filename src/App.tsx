import { useEffect, useRef, useState } from 'react'

const VIDEO_SRC = '/assets/kling_20261127_VIDEO_animate_1829_0.mp4'
const SENSITIVITY = 0.8

const desktopLinks = ['Labs', 'Studio', 'Openings', 'Shop']
const actions = ['Pitch us an idea', 'Come work here', 'Send a brief hello', 'See how we operate']

function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let intervalId: number | undefined
    const delayId = window.setTimeout(() => {
      let index = 0
      intervalId = window.setInterval(() => {
        index += 1
        setDisplayed(text.slice(0, index))
        if (index >= text.length) {
          window.clearInterval(intervalId)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(delayId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
  }, [speed, startDelay, text])

  return { displayed, done }
}

function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12" fill="none">
      <rect x="3.5" y="0.75" width="7.75" height="7.75" rx="1" stroke="currentColor" />
      <path d="M8.5 3.5H2.25a1.5 1.5 0 0 0-1.5 1.5v4.75a1.5 1.5 0 0 0 1.5 1.5H7a1.5 1.5 0 0 0 1.5-1.5V3.5Z" stroke="currentColor" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="flex flex-col gap-[5px]">
      <span
        className={`block h-[2px] w-6 bg-white transition-transform duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`}
      />
      <span className={`block h-[2px] w-6 bg-white transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
      <span
        className={`block h-[2px] w-6 bg-white transition-transform duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
      />
    </span>
  )
}

function Navbar({ menuOpen, onMenuToggle }: { menuOpen: boolean; onMenuToggle: () => void }) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <a href="#top" className="flex items-center gap-3 text-white no-underline" aria-label="Mainframe home">
          <span className="font-heading text-[21px] tracking-tight sm:text-[26px]">Mainframe®</span>
          <span className="select-none text-[25px] leading-none tracking-[-0.02em] sm:text-[30px]">✳︎</span>
        </a>

        <nav className="hidden items-center text-[23px] text-white md:flex" aria-label="Primary navigation">
          {desktopLinks.map((link, index) => (
            <span key={link}>
              <a href={`#${link.toLowerCase()}`} className="transition-opacity hover:opacity-60">
                {link}
              </a>
              {index < desktopLinks.length - 1 ? ', ' : ''}
            </span>
          ))}
        </nav>

        <a
          href="mailto:hello@mainframe.co"
          className="hidden text-[23px] text-white underline underline-offset-2 transition-opacity hover:opacity-60 md:block"
        >
          Get in touch
        </a>

        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center md:hidden"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={onMenuToggle}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </header>

      <div
        className={`fixed inset-0 z-[9] flex flex-col items-start justify-center gap-8 bg-black/90 px-8 text-white backdrop-blur-md transition-opacity duration-300 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        {desktopLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-[32px] font-medium leading-none transition-opacity hover:opacity-60"
            tabIndex={menuOpen ? 0 : -1}
            onClick={onMenuToggle}
          >
            {link}
          </a>
        ))}
        <a
          href="mailto:hello@mainframe.co"
          className="text-[32px] font-medium leading-none underline underline-offset-4 transition-opacity hover:opacity-60"
          tabIndex={menuOpen ? 0 : -1}
          onClick={onMenuToggle}
        >
          Get in touch
        </a>
      </div>
    </>
  )
}

function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const previousXRef = useRef<number | null>(null)
  const targetTimeRef = useRef(0)
  const pendingTargetRef = useRef<number | null>(null)
  const isSeekingRef = useRef(false)
  const durationRef = useRef(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [actionsVisible, setActionsVisible] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [copied, setCopied] = useState(false)
  const { displayed, done } = useTypewriter(
    'Glad you stopped in. Good taste tends to find us. Now, what are we building?',
  )

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setActionsVisible(true), 400)
    return () => window.clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const clamp = (value: number) => Math.min(Math.max(value, 0), durationRef.current)

    const seek = (nextTime: number) => {
      if (!durationRef.current) return
      const target = clamp(nextTime)
      targetTimeRef.current = target

      if (isSeekingRef.current) {
        pendingTargetRef.current = target
        return
      }

      isSeekingRef.current = true
      pendingTargetRef.current = null
      video.currentTime = target
    }

    const handleLoadedMetadata = () => {
      durationRef.current = Number.isFinite(video.duration) ? video.duration : 0
      targetTimeRef.current = video.currentTime
    }

    const handleSeeked = () => {
      isSeekingRef.current = false
      const nextTarget = pendingTargetRef.current
      pendingTargetRef.current = null

      if (nextTarget !== null && Math.abs(nextTarget - video.currentTime) > 0.001) {
        seek(nextTarget)
      }
    }

    const handleMouseMove = (event: MouseEvent) => {
      const previousX = previousXRef.current
      previousXRef.current = event.clientX
      if (previousX === null || !durationRef.current || window.innerWidth === 0) return

      const delta = event.clientX - previousX
      const offset = (delta / window.innerWidth) * SENSITIVITY * durationRef.current
      seek(targetTimeRef.current + offset)
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('seeked', handleSeeked)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('seeked', handleSeeked)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@mainframe.co')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main id="top" className="relative min-h-screen overflow-hidden bg-[#101010] text-white">
      <video
        ref={videoRef}
        className={`fixed inset-0 z-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-700 ${
          videoFailed ? 'opacity-0' : 'opacity-100'
        }`}
        muted
        playsInline
        preload="auto"
        onError={() => setVideoFailed(true)}
        aria-hidden="true"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      <div
        className={`video-fallback fixed inset-0 z-0 transition-opacity duration-700 ${
          videoFailed ? 'opacity-100' : 'pointer-events-none opacity-0'
         }`}
        aria-hidden="true"
      />
      <div className="fixed inset-0 z-0 bg-black/25" aria-hidden="true" />
      <Navbar menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} />

      <section className="relative z-[1] flex h-screen items-end overflow-hidden px-5 pb-12 sm:px-8 md:items-center md:px-10 md:pb-0">
        <div className="relative z-10 max-w-xl">
          <p
            className="pointer-events-none mb-5 select-none text-white sm:mb-6"
            style={{ fontSize: 'clamp(18px, 4vw, 26px)', lineHeight: 1.3, fontWeight: 400, filter: 'blur(4px)' }}
          >
            Hey there, meet A.R.I.A.,
            <br />
            Mainframe&apos;s Adaptive Response Interface Agent
          </p>

          <p
            className="mb-5 min-h-[54px] text-white sm:mb-6"
            style={{ fontSize: 'clamp(18px, 4vw, 26px)', lineHeight: 1.35, fontWeight: 400 }}
          >
            {displayed}
            {!done && <span className="typewriter-cursor ml-[2px] inline-block h-[1.1em] w-[2px] align-middle" />}
          </p>

          <div
            className={`flex flex-wrap gap-y-1 transition-[opacity,transform] duration-[400ms] ease-out ${
              actionsVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            {actions.map((action) => (
              <button
                key={action}
                type="button"
                className="mx-[0.2em] mb-[0.4em] inline-flex items-center justify-center whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-[0.3em] text-[13px] text-black transition-colors duration-200 hover:bg-black hover:text-white sm:px-5 sm:text-[15px]"
              >
                {action}
              </button>
            ))}

            <button
              type="button"
              className="mx-[0.2em] mb-[0.4em] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white bg-transparent px-4 py-[0.3em] text-[13px] text-white transition-colors duration-200 hover:bg-white hover:text-black sm:gap-3 sm:px-5 sm:text-[15px]"
              onClick={copyEmail}
              aria-label="Copy hello@mainframe.co email address"
            >
              <span>
                Reach us: <span className="underline underline-offset-1">hello@mainframe.co</span>
              </span>
              <CopyIcon />
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email copied' : ''}
              </span>
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
