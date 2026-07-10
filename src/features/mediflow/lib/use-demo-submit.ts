"use client";

import { useState } from "react";

export function useDemoSubmit(delayMs = 450) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  function run(action: () => void) {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setTimeout(() => {
      action();
      setIsSubmitting(false);
    }, delayMs);
  }

  return { isSubmitting, run };
}
