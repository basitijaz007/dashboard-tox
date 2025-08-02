"use client";

import { useEffect, useState } from "react";
import { MyProgress } from "@/components/dashboard/my-progress";

export function MyProgressClient() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? <MyProgress /> : null;
}
