import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Repeatable hand-drawn SVG stickman animation for every lamp toggle.
 *
 * mode === 'on' (Dark -> Light, ~3.9s):
 *   walk-in -> strike-1 (fail) -> strike-2 (flame) -> walk-to-lamp
 *   -> light-lamp (triggers light mode) -> thumbs-up + note -> walk-away
 *
 * mode === 'off' (Light -> Dark, ~2.35s):
 *   walk-in-off -> reach-off (triggers dark mode) -> nod -> walk-away
 */
export function StickmanEasterEgg({ mode = 'on', lampRect, onSwitchTheme, onComplete }) {
  const isTurnOn = mode === 'on'
  const [phase, setPhase] = useState(isTurnOn ? 'walk-in' : 'walk-in-off')
  const [entered, setEntered] = useState(false)
  const [isRoomLit, setIsRoomLit] = useState(!isTurnOn)

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setEntered(true)
    })

    const timers = []
    const at = (ms, fn) => {
      timers.push(window.setTimeout(fn, ms))
    }

    if (isTurnOn) {
      at(650, () => setPhase('strike-1'))
      at(1080, () => setPhase('strike-2'))
      at(1520, () => setPhase('walk-to-lamp'))
      at(2020, () => {
        setPhase('light-lamp')
        setIsRoomLit(true)
        onSwitchTheme?.()
      })
      at(2240, () => setPhase('thumbs-up'))
      at(3180, () => setPhase('walk-away'))
      at(3900, () => onComplete?.())
    } else {
      at(660, () => {
        setPhase('reach-off')
      })
      at(900, () => {
        setIsRoomLit(false)
        onSwitchTheme?.()
      })
      at(1180, () => setPhase('nod'))
      at(1620, () => setPhase('walk-away'))
      at(2340, () => onComplete?.())
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [isTurnOn, onSwitchTheme, onComplete])

  if (typeof document === 'undefined' || !lampRect) return null

  const vw = window.innerWidth
  const isCompact = vw < 480
  const scale = isCompact ? 0.86 : 1

  const lampCenterX = lampRect.left + lampRect.width / 2
  const lampCenterY = lampRect.top + lampRect.height / 2

  // Open ledge cleanly BELOW the navbar so stickman never overlaps links or logo
  const floorY = Math.round(Math.max(118, lampRect.bottom + (isCompact ? 68 : 74)))
  const lampStopX = Math.round(Math.max(90, Math.min(vw - 44, lampCenterX - (isCompact ? 20 : 24))))
  const strikeX = Math.round(Math.max(46, lampStopX - (isCompact ? 66 : 86)))
  const startX = Math.round(Math.max(-44, strikeX - (isCompact ? 80 : 108)))
  const exitX = Math.round(Math.max(-56, startX - 24))

  let posX = startX
  if (!entered) {
    posX = startX
  } else if (phase === 'walk-in' || phase === 'strike-1' || phase === 'strike-2') {
    posX = strikeX
  } else if (
    phase === 'walk-in-off' ||
    phase === 'walk-to-lamp' ||
    phase === 'light-lamp' ||
    phase === 'reach-off' ||
    phase === 'thumbs-up' ||
    phase === 'nod'
  ) {
    posX = lampStopX
  } else {
    posX = exitX
  }

  const isWalking =
    phase === 'walk-in' ||
    phase === 'walk-in-off' ||
    phase === 'walk-to-lamp' ||
    phase === 'walk-away'
  const isFacingLeft = phase === 'walk-away'
  const hasFlame =
    isTurnOn &&
    (phase === 'strike-2' || phase === 'walk-to-lamp' || phase === 'light-lamp')
  const showSparkFail = isTurnOn && phase === 'strike-1'
  const showMatchstick = isTurnOn && phase !== 'thumbs-up' && phase !== 'walk-away'
  const showMatchbox = isTurnOn && (phase === 'strike-1' || phase === 'strike-2')
  const showThumbsUp = isTurnOn && phase === 'thumbs-up'
  const showNote = isTurnOn && phase === 'thumbs-up'
  const isReachingUp = phase === 'light-lamp' || phase === 'reach-off'

  const walkDuration =
    phase === 'walk-in' || phase === 'walk-in-off'
      ? '620ms'
      : phase === 'walk-to-lamp'
        ? '480ms'
        : phase === 'walk-away'
          ? '680ms'
          : '180ms'

  const actorStyle = {
    '--stick-current-x': `${posX}px`,
    '--stick-floor-y': `${floorY}px`,
    '--stick-scale': String(scale),
    '--stick-dur': walkDuration,
  }

  const noteRight = Math.round(Math.max(16, vw - lampStopX + (isCompact ? 24 : 30)))
  const noteTop = Math.round(floorY - (isCompact ? 34 : 38))
  const strokeColor = isRoomLit ? '#141416' : '#F4F2EE'

  return createPortal(
    <div
      aria-hidden="true"
      data-stickman-mode={mode}
      data-stickman-phase={phase}
      className="stickman-stage fixed inset-0 z-[96] pointer-events-none overflow-hidden"
    >
      {/* Subtle shelf line directly beneath stickman */}
      <div
        className="stickman-ledge"
        style={{
          left: `${Math.max(12, strikeX - 36)}px`,
          top: `${floorY}px`,
          width: `${Math.max(110, lampStopX - Math.max(12, strikeX - 36) + 34)}px`,
          backgroundColor: isRoomLit ? 'rgba(20, 20, 22, 0.2)' : 'rgba(244, 242, 238, 0.2)',
          opacity: phase === 'walk-away' ? 0 : 1,
        }}
      />

      {/* Tiny matchbox while striking */}
      {showMatchbox && (
        <div
          className="stickman-matchbox"
          style={{
            left: `${strikeX + 18}px`,
            top: `${floorY - 9}px`,
            borderColor: strokeColor,
            backgroundColor: isRoomLit ? '#EAE5DC' : '#1E1E22',
          }}
        >
          <span className="stickman-matchbox-strip" />
        </div>
      )}

      {/* Brief upward pop glow on lamp switch ON */}
      {phase === 'light-lamp' && (
        <span
          className="stickman-reach-glow"
          style={{
            left: `${lampCenterX}px`,
            top: `${lampCenterY}px`,
          }}
        />
      )}

      {/* Brief subtle click ring on lamp switch OFF */}
      {phase === 'reach-off' && (
        <span
          className="stickman-off-click"
          style={{
            left: `${lampCenterX}px`,
            top: `${lampCenterY}px`,
          }}
        />
      )}

      {/* Hand-drawn 2D SVG stickman */}
      <div
        className={`stickman-actor ${
          isWalking ? 'is-walking' : ''
        } ${isFacingLeft ? 'is-leaving' : ''} stickman-phase-${phase}`}
        style={actorStyle}
      >
        <svg
          width="52"
          height="60"
          viewBox="0 0 52 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="stickman-svg"
          style={{ color: strokeColor }}
        >
          {/* Head */}
          <g className="stickman-head">
            <circle
              cx="22"
              cy="14"
              r="6.2"
              stroke="currentColor"
              strokeWidth="2"
              fill={isRoomLit ? '#F5F2EC' : '#0B0B0C'}
            />
            <circle cx="24.2" cy="13.2" r="1" fill="currentColor" />
            {showThumbsUp && (
              <path
                d="M21.5 16.2 Q23.6 17.8 25.4 16"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>

          {/* Torso */}
          <path
            d="M22 20.5 L22 38"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Legs */}
          <g className="stickman-leg-back">
            <path
              d="M22 38 L15 54"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
          <g className="stickman-leg-front">
            <path
              d="M22 38 L29 54"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Back arm */}
          <g className="stickman-arm-back">
            <path
              d="M22 25 L14 33"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Front arm */}
          <g className={`stickman-arm-front ${showThumbsUp ? 'is-thumbs-up' : ''}`}>
            {showThumbsUp ? (
              <>
                <path
                  d="M22 25 L32 23"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M32 23 L32 17.5 M31.5 23.2 C33.5 23.2 35.5 22.8 35.5 21.2 C35.5 20.2 33.8 20 32.5 20"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                <path
                  d={
                    isReachingUp
                      ? 'M22 25 L33 11'
                      : phase === 'walk-to-lamp'
                        ? 'M22 25 L34 22'
                        : phase === 'walk-in-off' || phase === 'nod' || phase === 'walk-away'
                          ? 'M22 25 L31 32'
                          : 'M22 25 L35 30'
                  }
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Small reaching tap line when switching OFF */}
                {phase === 'reach-off' && (
                  <circle cx="34.5" cy="9.5" r="2" fill="currentColor" />
                )}

                {/* Matchstick only during ON sequence */}
                {showMatchstick && (
                  <>
                    <path
                      d={
                        phase === 'light-lamp'
                          ? 'M33 11 L38 4'
                          : phase === 'walk-to-lamp'
                            ? 'M34 22 L41 16'
                            : 'M35 30 L42 27'
                      }
                      stroke="#C9A27A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={phase === 'light-lamp' ? 38 : phase === 'walk-to-lamp' ? 41 : 42}
                      cy={phase === 'light-lamp' ? 4 : phase === 'walk-to-lamp' ? 16 : 27}
                      r="1.7"
                      fill="#E45235"
                    />
                  </>
                )}

                {/* Failed strike sparks */}
                {showSparkFail && (
                  <g className="stickman-sparks">
                    <path d="M44 25 L47 22" stroke="#F5B84B" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M45 28 L49 28" stroke="#E45235" strokeWidth="1.3" strokeLinecap="round" />
                  </g>
                )}

                {/* Warm orange-yellow flame anchored tightly to match tip */}
                {hasFlame && (
                  <g
                    transform={`translate(${
                      phase === 'light-lamp' ? 38 : phase === 'walk-to-lamp' ? 41 : 42
                    }, ${
                      phase === 'light-lamp' ? 4 : phase === 'walk-to-lamp' ? 16 : 27
                    })`}
                  >
                    <g className="stickman-flame">
                      <circle cx="0" cy="-3.5" r="7.5" fill="rgba(255, 196, 92, 0.3)" />
                      <path
                        d="M0 0 C-3.2 -2.2 -2.8 -6.4 0 -8.8 C2.8 -6.4 3.2 -2.2 0 0Z"
                        fill="#F59E0B"
                      />
                      <path
                        d="M0 -1 C-1.6 -2.4 -1.4 -4.8 0 -6.2 C1.4 -4.8 1.6 -2.4 0 -1Z"
                        fill="#FEF08A"
                      />
                    </g>
                  </g>
                )}
              </>
            )}
          </g>
        </svg>
      </div>

      {/* Tiny handwritten note on ON completion */}
      {isTurnOn && (
        <div
          className={`stickman-note font-display-serif italic ${showNote ? 'is-visible' : ''}`}
          style={{
            right: `${noteRight}px`,
            top: `${noteTop}px`,
            color: isRoomLit ? '#141416' : '#F4F2EE',
            backgroundColor: isRoomLit ? 'rgba(245, 242, 236, 0.92)' : 'rgba(11, 11, 12, 0.9)',
          }}
        >
          You’re welcome. – Stickman
        </div>
      )}
    </div>,
    document.body,
  )
}
