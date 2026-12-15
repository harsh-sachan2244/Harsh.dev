import React, { useEffect, useState, useRef } from 'react'
import {
  SiReact,
  SiPython,
  SiNodedotjs,
  SiJavascript,
  SiMongodb,
  SiGit,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import { TbBrain } from 'react-icons/tb'
import './Preloader.css'

const BOOT_LOGS = [
  { threshold: 8, text: 'initializing core_runtime ...', tag: 'OK' },
  { threshold: 28, text: 'loading neural_modules [AI · FullStack] ...', tag: 'OK' },
  { threshold: 52, text: 'mounting projects [04 builds] ...', tag: 'OK' },
  { threshold: 78, text: 'calibrating studio_ui ...', tag: 'READY' },
]

const ORBIT_NODES = [
  { Icon: SiReact, label: 'React', threshold: 12, pos: 'node-1' },
  { Icon: SiPython, label: 'Python', threshold: 24, pos: 'node-2' },
  { Icon: SiJavascript, label: 'JS', threshold: 36, pos: 'node-3' },
  { Icon: SiNodedotjs, label: 'Node', threshold: 48, pos: 'node-4' },
  { Icon: TbBrain, label: 'AI', threshold: 60, pos: 'node-5' },
  { Icon: SiMongodb, label: 'Mongo', threshold: 72, pos: 'node-6' },
  { Icon: FaJava, label: 'Java', threshold: 84, pos: 'node-7' },
  { Icon: SiGit, label: 'Git', threshold: 94, pos: 'node-8' },
]

function Preloader({ onRevealStart, onComplete }) {
  const [progress, setProgress] = useState(0)
  const [elapsedSec, setElapsedSec] = useState('0.0')
  const [isSplitting, setIsSplitting] = useState(false)
  const triggeredSplitRef = useRef(false)

  const triggerSplit = () => {
    if (triggeredSplitRef.current) return
    triggeredSplitRef.current = true
    setProgress(100)
    setIsSplitting(true)
    onRevealStart?.()
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const startTime = performance.now()
    const totalDuration = 6400 // 6.4s buildup + 0.85s reveal = ~7.25s total
    let rafId

    const tick = (now) => {
      if (triggeredSplitRef.current) return
      const elapsed = now - startTime
      const t = Math.min(elapsed / totalDuration, 1)

      // Smooth blended curve (keeps telemetry steady across the full ~6.4s)
      const easeInOut =
        t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      const blended = t * 0.55 + easeInOut * 0.45
      const value = Math.min(Math.round(blended * 100), 100)

      setProgress(value)
      setElapsedSec((Math.min(elapsed, totalDuration) / 1000).toFixed(1))

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        triggerSplit()
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!isSplitting) return undefined

    const finishTimer = window.setTimeout(() => {
      document.body.style.overflow = ''
      onComplete?.()
    }, 850)

    return () => window.clearTimeout(finishTimer)
  }, [isSplitting, onComplete])

  const radius = 56
  const circumference = 2 * Math.PI * radius
  const strokeOffset = circumference - (progress / 100) * circumference
  const showIdentity = progress >= 52

  return (
    <div
      className={`preloader-root ${isSplitting ? 'is-splitting' : ''}`}
      role="status"
      aria-label="Loading Harsh Sachan portfolio"
    >
      {/* Top & Bottom Architectural Shutters */}
      <div className="curtain curtain-top" aria-hidden="true" />
      <div className="curtain curtain-bottom" aria-hidden="true" />

      {/* Horizontal Crosshair & Splitting Laser Seam */}
      <div className="horizon-guide" aria-hidden="true" />
      <div className="split-seam" aria-hidden="true" />

      {/* Top HUD Telemetry Bar */}
      <div className="preloader-hud preloader-hud-top" aria-hidden="true">
        <span className="hud-tag">
          <span className="hud-live-dot" /> SYS.BOOT // HS_PORTFOLIO
        </span>
        <span className="hud-coords">28.47°N · 77.50°E</span>
      </div>

      {/* Center Stage: Dual Orbital Ring + Tech Constellation + Typography */}
      <div className="preloader-center">
        <div className="orbital-stage">
          {/* Outer Dashed Mechanical Ring */}
          <div className="orbital-outer-ring" aria-hidden="true" />

          {/* Sequential Tech Constellation Nodes Charging Around Ring */}
          {ORBIT_NODES.map(({ Icon, pos, threshold }, idx) => (
            <span
              key={idx}
              className={`orbit-tech-node ${pos} ${progress >= threshold ? 'is-charged' : ''}`}
              aria-hidden="true"
            >
              <Icon />
            </span>
          ))}

          {/* SVG Progress Ring + Inner HS Core */}
          <div className="preloader-ring-wrap">
            <svg className="preloader-svg" viewBox="0 0 132 132" aria-hidden="true">
              <defs>
                <linearGradient id="loaderStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fde68a" />
                  <stop offset="50%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#fb7185" />
                </linearGradient>
              </defs>
              <circle className="preloader-track" cx="66" cy="66" r={radius} />
              <circle
                className="preloader-arc"
                cx="66"
                cy="66"
                r={radius}
                stroke="url(#loaderStroke)"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
              />
            </svg>

            <div className="preloader-monogram">
              <span>HS</span>
            </div>
          </div>
        </div>

        {/* Act Switch: Terminal Boot Stream -> Hero Identity Reveal */}
        <div className="preloader-stage-text">
          {!showIdentity ? (
            <div className="boot-terminal">
              {BOOT_LOGS.map((log, i) => {
                const visible = progress >= log.threshold
                return (
                  <div
                    key={i}
                    className={`boot-line ${visible ? 'is-visible' : ''}`}
                  >
                    <span className="boot-prompt">&gt;</span>
                    <span className="boot-cmd">{log.text}</span>
                    <span className="boot-ok">[{log.tag}]</span>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="identity-reveal">
              <h2 className="reveal-title">HARSH SACHAN</h2>
              <div className="reveal-roles">
                <span className={progress >= 58 ? 'role-lit' : ''}>CSE-AI ENGINEER</span>
                <span className="role-sep">·</span>
                <span className={progress >= 72 ? 'role-lit' : ''}>FULL-STACK BUILDER</span>
                <span className="role-sep">·</span>
                <span className={progress >= 86 ? 'role-lit' : ''}>AI SYSTEMS</span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Segmented Laser Progress Meter */}
        <div className="preloader-meter-wrap">
          <div className="preloader-meter-track">
            <div
              className="preloader-meter-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="preloader-meter-labels">
            <span className="meter-time">T+{elapsedSec}s</span>
            <span className="meter-pct">{String(progress).padStart(2, '0')}%</span>
          </div>
        </div>
      </div>

      {/* Bottom HUD Bar with Subtle Skip Control */}
      <div className="preloader-hud preloader-hud-bottom">
        <span className="hud-sub">WARM_NOIR // ARCHITECTURE</span>
        <button
          type="button"
          className="preloader-skip-btn"
          onClick={triggerSplit}
          aria-label="Skip intro animation"
        >
          Skip Intro &rarr;
        </button>
      </div>
    </div>
  )
}

export default Preloader
