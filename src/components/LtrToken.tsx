"use client";

import React from "react";

export function LtrToken({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      style={{ unicodeBidi: "isolate", direction: "ltr" }}
      className={`inline-block ${className}`}
    >
      {children}
    </bdi>
  );
}
