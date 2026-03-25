"use client";

import * as React from "react";

export function ReloginHintTracker() {
  React.useEffect(() => {
    try {
      localStorage.setItem("traderos_has_visited_app", "1");
    } catch {
      // ignore
    }
  }, []);

  return null;
}
