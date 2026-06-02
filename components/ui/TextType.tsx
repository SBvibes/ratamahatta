"use client";

import { type ElementType, type ReactNode, useEffect, useRef, useState } from "react";

import styles from "./TextType.module.css";

interface TextTypeProps {
  text: string;
  as?: ElementType;
  className?: string;
  typingSpeed?: number;
  initialDelay?: number;
  variableSpeed?: {
    min: number;
    max: number;
  };
  showCursor?: boolean;
  cursorCharacter?: string;
  onComplete?: () => void;
  ariaHidden?: boolean;
}

function joinClasses(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function getNextDelay(typingSpeed: number, variableSpeed?: { min: number; max: number }) {
  if (!variableSpeed) {
    return typingSpeed;
  }

  return Math.random() * (variableSpeed.max - variableSpeed.min) + variableSpeed.min;
}

export default function TextType({
  text,
  as,
  className,
  typingSpeed = 24,
  initialDelay = 0,
  variableSpeed,
  showCursor = true,
  cursorCharacter = "_",
  onComplete,
  ariaHidden = true,
}: TextTypeProps) {
  const Component = as ?? "span";
  const [visibleLength, setVisibleLength] = useState(0);
  const timeoutRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const latestOnComplete = useRef(onComplete);

  useEffect(() => {
    latestOnComplete.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    completedRef.current = false;

    const clearScheduledTimeout = () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    const complete = () => {
      if (completedRef.current) {
        return;
      }

      completedRef.current = true;
      latestOnComplete.current?.();
    };

    const typeNextCharacter = (nextLength: number) => {
      setVisibleLength(nextLength);

      if (nextLength >= text.length) {
        complete();
        return;
      }

      timeoutRef.current = window.setTimeout(
        () => typeNextCharacter(nextLength + 1),
        getNextDelay(typingSpeed, variableSpeed),
      );
    };

    clearScheduledTimeout();

    timeoutRef.current = window.setTimeout(() => typeNextCharacter(1), initialDelay);

    return clearScheduledTimeout;
  }, [initialDelay, text, typingSpeed, variableSpeed]);

  const isTyping = visibleLength < text.length;
  const visibleText = text.slice(0, visibleLength);
  const children: ReactNode = (
    <>
      {visibleText}
      {showCursor && isTyping ? <span className={styles.cursor}>{cursorCharacter}</span> : null}
    </>
  );

  return (
    <Component className={joinClasses(styles.textType, className)} aria-hidden={ariaHidden}>
      {children}
    </Component>
  );
}
