"use client";

import React from "react";

export function HowItWorksButton({
  className = "inline-flex h-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-7 text-[15px] font-[600] text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-[#d1d5db] hover:bg-[#f8f9fa] active:bg-[#f3f4f6]",
  children = "How it works",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("how-it-works");
    if (target) {
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });
      window.history.pushState(null, "", "#how-it-works");
    }
  };

  return (
    <a href="#how-it-works" onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
