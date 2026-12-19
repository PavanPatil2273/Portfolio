import { memo } from 'react'

/**
 * Pure CSS / GPU-composited radial illumination overlay.
 * Driven strictly by html[data-lamp-wave="on"|"off"] and CSS transform/opacity
 * with zero blur filters, zero box-shadows, and zero React re-renders.
 */
export const LightSpreadOverlay = memo(function LightSpreadOverlay() {
  return (
    <div aria-hidden="true" className="lamp-overlay-root">
      <div className="lamp-wave-glow" />
      <div className="lamp-ignition-bloom" />
    </div>
  )
})
