import { motion, AnimatePresence } from 'framer-motion'

export function LightSpreadOverlay({ wave }) {
  return (
    <AnimatePresence>
      {wave && (
        <div
          key={wave.id}
          aria-hidden="true"
          className="fixed inset-0 z-[95] pointer-events-none overflow-hidden"
        >
          {/* 1. Small warm golden filament ignition directly around the lamp */}
          <motion.div
            initial={
              wave.mode === 'on'
                ? { opacity: 0, scale: 0.15 }
                : { opacity: 0.72, scale: 1.1 }
            }
            animate={
              wave.mode === 'on'
                ? { opacity: [0, 0.92, 0.45, 0], scale: [0.15, 1.35, 2.2, 2.6] }
                : { opacity: [0.72, 0.28, 0], scale: [1.1, 0.45, 0.1] }
            }
            transition={{
              duration: wave.mode === 'on' ? 0.9 : 0.7,
              ease: [0.22, 1, 0.36, 1],
              times: wave.mode === 'on' ? [0, 0.22, 0.65, 1] : [0, 0.55, 1],
            }}
            style={{
              position: 'fixed',
              left: `${wave.x}px`,
              top: `${wave.y}px`,
              width: '220px',
              height: '220px',
              marginLeft: '-110px',
              marginTop: '-110px',
              borderRadius: '9999px',
              background:
                'radial-gradient(circle, rgba(255, 224, 166, 0.72) 0%, rgba(242, 194, 120, 0.34) 32%, rgba(235, 180, 108, 0.1) 60%, transparent 78%)',
              filter: 'blur(12px)',
              willChange: 'transform, opacity',
            }}
          />

          {/* 2. Large soft radial illumination wave washing across the entire room */}
          <motion.div
            initial={
              wave.mode === 'on'
                ? { opacity: 0, scale: 0.04 }
                : { opacity: 0.45, scale: 1 }
            }
            animate={
              wave.mode === 'on'
                ? { opacity: [0, 0.68, 0.32, 0], scale: [0.04, 0.42, 1.04, 1.16] }
                : { opacity: [0.45, 0.22, 0], scale: [1, 0.38, 0.03] }
            }
            transition={{
              duration: wave.mode === 'on' ? 1.02 : 0.88,
              ease: wave.mode === 'on' ? [0.22, 1, 0.36, 1] : [0.4, 0, 0.2, 1],
              times: wave.mode === 'on' ? [0, 0.18, 0.7, 1] : [0, 0.58, 1],
            }}
            style={{
              position: 'fixed',
              left: `${wave.x}px`,
              top: `${wave.y}px`,
              width: `${wave.radius * 2.15}px`,
              height: `${wave.radius * 2.15}px`,
              marginLeft: `${-wave.radius * 1.075}px`,
              marginTop: `${-wave.radius * 1.075}px`,
              borderRadius: '9999px',
              background:
                wave.mode === 'on'
                  ? 'radial-gradient(circle, rgba(255, 240, 210, 0.22) 0%, rgba(252, 224, 174, 0.22) 48%, rgba(244, 200, 134, 0.3) 76%, rgba(244, 200, 134, 0.0) 98%)'
                  : 'radial-gradient(circle, rgba(245, 214, 158, 0.28) 0%, rgba(242, 194, 120, 0.14) 55%, rgba(11, 11, 12, 0.16) 82%, transparent 98%)',
              willChange: 'transform, opacity',
            }}
          />

          {/* 3. Subtle feathered warm edge halo tracing the expanding/contracting light front */}
          <motion.div
            initial={
              wave.mode === 'on'
                ? { opacity: 0, scale: 0.02 }
                : { opacity: 0.42, scale: 1 }
            }
            animate={
              wave.mode === 'on'
                ? { opacity: [0, 0.52, 0.38, 0], scale: [0.02, 0.36, 1.0, 1.08] }
                : { opacity: [0.42, 0.26, 0], scale: [1, 0.32, 0.02] }
            }
            transition={{
              duration: wave.mode === 'on' ? 0.98 : 0.86,
              ease: wave.mode === 'on' ? [0.22, 1, 0.36, 1] : [0.4, 0, 0.2, 1],
              times: wave.mode === 'on' ? [0, 0.16, 0.72, 1] : [0, 0.62, 1],
            }}
            style={{
              position: 'fixed',
              left: `${wave.x}px`,
              top: `${wave.y}px`,
              width: `${wave.radius * 2}px`,
              height: `${wave.radius * 2}px`,
              marginLeft: `${-wave.radius}px`,
              marginTop: `${-wave.radius}px`,
              borderRadius: '9999px',
              border: '1px solid rgba(255, 224, 166, 0.32)',
              boxShadow:
                '0 0 80px 18px rgba(248, 206, 136, 0.18), inset 0 0 90px 16px rgba(255, 224, 166, 0.12)',
              willChange: 'transform, opacity',
            }}
          />
        </div>
      )}
    </AnimatePresence>
  )
}
