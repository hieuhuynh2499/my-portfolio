"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type RoleRotatorProps = {
  roles: string[];
};

export function RoleRotator({ roles }: RoleRotatorProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (roles.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, [roles.length]);

  if (reduceMotion) {
    return <span>{roles[index]}</span>;
  }

  return (
    <span className="inline-flex min-h-9 items-center text-brand-300" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
