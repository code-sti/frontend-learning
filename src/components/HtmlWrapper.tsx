"use client";

import { useEffect } from "react";
import { nissanFont } from "@/lib/fonts";

export default function HtmlWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const html = document.querySelector("html");
    if (html) {
      html.lang = "en";
      html.className = `${nissanFont.variable}`;
    }
  }, []);

  return <>{children}</>;
}
