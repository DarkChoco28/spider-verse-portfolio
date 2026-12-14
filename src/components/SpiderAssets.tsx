import React from "react";

export function SpiderEmblem({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stylized Spider-Verse Red Spider Emblem */}
      <path
        d="M32 18C28.8 18 26.5 21 26.5 24.5C26.5 26.5 27.6 28.2 29 29.2C26.8 31 25.5 34.8 25.5 39.2C25.5 45.2 28.4 49.5 32 51.5C35.6 49.5 38.5 45.2 38.5 39.2C38.5 34.8 37.2 31 35 29.2C36.4 28.2 37.5 26.5 37.5 24.5C37.5 21 35.2 18 32 18Z"
        fill="#E51923"
      />
      {/* Upper Legs */}
      <path
        d="M27 25L19 14L14 19M37 25L45 14L50 19"
        stroke="#E51923"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Mid-Upper Legs */}
      <path
        d="M26 29L13 24L10 34M38 29L51 24L54 34"
        stroke="#E51923"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Mid-Lower Legs */}
      <path
        d="M26 33L14 38L15 51M38 33L50 38L49 51"
        stroke="#E51923"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Lower Legs */}
      <path
        d="M27 38L20 47L23 56M37 38L44 47L41 56"
        stroke="#E51923"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function CrownDoodle({ className = "w-9 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 35L6 13L21 23L32 7L43 23L58 13L54 35H10Z"
        stroke="#E51923"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 41H52"
        stroke="#E51923"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrushButtonShape({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 64"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer crimson jagged brush stroke */}
      <path
        d="M14 14L4 23L11 32L3 42L16 53L48 51L82 55L136 52L198 55L244 51L257 38L249 27L256 17L238 9L176 11L116 8L62 12L14 14Z"
        fill="#E51923"
      />
      {/* Inner darker crimson highlight */}
      <path
        d="M18 18L11 26L15 36L12 45L26 49L122 48L238 48L247 36L242 22L230 14L126 14L18 18Z"
        fill="#C81020"
      />
    </svg>
  );
}

export function SkillBrandIcon({ id }: { id: string }) {
  switch (id) {
    case "nextjs":
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black border border-white/25 shadow-inner">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="currentColor">
            <path d="M16.5 19.2L9.2 7.5H7.2V16.5H8.9V10.1L15.1 19.8C15.6 19.6 16.1 19.4 16.5 19.2ZM16.8 7.5H15.2V14.1L16.8 16.5V7.5Z" />
          </svg>
        </div>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#61dafb]" fill="none">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "typescript":
      return (
        <div className="flex h-10 w-10 items-end justify-end rounded-md bg-[#3178c6] p-1.5 shadow-md">
          <span className="font-sans text-[15px] font-extrabold leading-none tracking-tight text-white">
            TS
          </span>
        </div>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#38bdf8]" fill="currentColor">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
        </svg>
      );
    case "rust":
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-slate-200 bg-slate-900/80 text-white shadow-inner">
          <span className="font-serif text-xl font-black leading-none">R</span>
        </div>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none">
          <rect
            x="12"
            y="2.1"
            width="14"
            height="14"
            rx="2"
            transform="rotate(45 12 2.1)"
            fill="#f05032"
          />
          <circle cx="12" cy="9" r="1.5" fill="white" />
          <circle cx="12" cy="15.5" r="1.5" fill="white" />
          <circle cx="15.5" cy="12" r="1.5" fill="white" />
          <path d="M12 10.5V14M12 9L14.5 11.2" stroke="white" strokeWidth="1.5" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none">
          <path d="M17.5 3L21 4.8V19.2L17.5 21L9 13.4L5.2 16.4L3.5 15.2L6.8 12L3.5 8.8L5.2 7.6L9 10.6L17.5 3Z" fill="#007acc" />
          <path d="M17.5 3L9 10.6V13.4L17.5 21V3Z" fill="#23a9f2" opacity="0.85" />
        </svg>
      );
    default:
      return (
        <div className="flex h-10 w-10 items-center justify-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-white" />
        </div>
      );
  }
}

export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function DiscordIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}
