"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  delay?: number;
}

export function TextGenerateEffect({ words, className, delay = 0 }: TextGenerateEffectProps) {
  const reduceMotion = useReducedMotion();
  const tokens = words.split(" ");

  if (reduceMotion) {
    return <span className={className}>{words}</span>;
  }

  return (
    <span className={cn("inline-block", className)} aria-label={words}>
      {tokens.map((word, index) => (
        <motion.span
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, filter: "blur(8px)", y: 16 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.55, delay: delay + index * 0.12, ease: "easeOut" }}
          key={`${word}-${index}`}
        >
          {word}
          {index < tokens.length - 1 ? "\u00a0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
