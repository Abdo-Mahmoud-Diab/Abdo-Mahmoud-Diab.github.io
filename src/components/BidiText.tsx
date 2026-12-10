"use client";

import React from "react";
import { LtrToken } from "@/components/LtrToken";

const LTR_TOKEN_REGEX =
  /(@sky3dx|\+20\s*155\s*779\s*6150|\+?3,000,000\+?|\+?17,000\+?|\+?3M\+?|\+?17K\+?|\+?70–100\+|9:16|16:9|Premiere Pro & CapCut|Adobe Premiere Pro|Adobe Photoshop|Google AI Pro|AI Agents|Premiere Pro|Photoshop|CapCut|Showreel|Snapchat|YouTube|TikTok|Shorts|Reels|Meta)/g;

export function BidiText({ text }: { text: string }) {
  const parts = text.split(LTR_TOKEN_REGEX);
  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <LtrToken key={idx}>{part}</LtrToken>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}
