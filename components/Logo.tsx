import { site } from "@/content/site";

// Handwritten wordmark with a little heart over the last letter.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`hand relative inline-block font-bold text-red leading-none ${className}`}>
      {site.name}
      <svg
        viewBox="0 0 20 18"
        className="absolute -right-[0.35em] -top-[0.2em] h-[0.45em] w-[0.5em]"
        aria-hidden="true"
      >
        <path
          d="M10 16 C3 11 1 7 3 4 C5 1 9 2 10 5 C11 2 15 1 17 4 C19 7 17 11 10 16Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
