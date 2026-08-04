import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { attachMagnetic } from '../lib/animate.js';

/** Primary CTA that leans toward the cursor. Falls back to a plain Link on touch. */
export default function MagneticLink({ to, href, className = '', strength = 0.24, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => attachMagnetic(ref.current, { strength }), [strength]);

  if (href) {
    return (
      <a ref={ref} href={href} className={className} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link ref={ref} to={to} className={className} {...rest}>
      {children}
    </Link>
  );
}
