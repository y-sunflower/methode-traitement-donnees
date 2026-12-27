"use client";

import { useEffect } from "react";
import { prepareR } from "@/lib/r-runtime";

export function RSession() {
  useEffect(() => { void prepareR(); }, []);
  return null;
}
