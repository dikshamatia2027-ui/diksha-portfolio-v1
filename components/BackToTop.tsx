"use client";

import Roll from "./Roll";

export default function BackToTop() {
  return (
    <button type="button" className="bracket" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      [ <Roll>back to top</Roll> ]
    </button>
  );
}
