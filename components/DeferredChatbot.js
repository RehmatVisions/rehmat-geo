"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const VezelAIChatbot = dynamic(() => import("@/components/VezelAIChatbot"), { ssr: false });

export default function DeferredChatbot() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer;
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(() => setReady(true), { timeout: 2200 });
      return () => window.cancelIdleCallback(idleId);
    }
    timer = window.setTimeout(() => setReady(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  return ready ? <VezelAIChatbot /> : null;
}
