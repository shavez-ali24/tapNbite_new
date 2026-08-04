import { useEffect, useRef } from 'react';
import { attachTilt } from '../lib/animate.js';

/**
 * Card that tilts toward the pointer in 3D and carries a glow that follows the cursor.
 * Pointer-fine devices only — on touch it renders as a plain card.
 *
 * The glow is a CSS radial-gradient positioned from the --glow-x/--glow-y variables
 * that attachTilt writes, so the expensive part stays on the compositor.
 */
export default function TiltCard({ as: Tag = 'div', className = '', glow = true, max = 8, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => attachTilt(ref.current, { max }), [max]);

  return (
    <Tag ref={ref} className={`tilt-card ${glow ? 'tilt-card--glow' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
