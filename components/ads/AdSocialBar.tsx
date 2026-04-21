'use client';
import { useEffect } from 'react';

export function AdSocialBar({ src1, src2 }: { src1: string; src2?: string }) {
  useEffect(() => {
    const scripts: HTMLScriptElement[] = [];
    [src1, src2].filter(Boolean).forEach((src) => {
      const s = document.createElement('script');
      s.src = src!;
      s.async = true;
      document.head.appendChild(s);
      scripts.push(s);
    });
    return () => scripts.forEach((s) => s.parentNode?.removeChild(s));
  }, [src1, src2]);
  return null;
}
