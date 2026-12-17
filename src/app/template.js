'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAnimate, useReducedMotion } from 'motion/react';

export default function Template({ children }) {
  const [scope, animate] = useAnimate();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!scope.current || reduceMotion) return undefined;

    const controls = animate(scope.current, { opacity: [0, 1] }, {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => controls.stop();
  }, [animate, pathname, reduceMotion, scope]);

  return <div ref={scope} className="route-transition">{children}</div>;
}
