"use client";

import { Suspense } from "react";
import VerifyEmail from "@/pages/VerifyEmail";

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmail />
    </Suspense>
  );
}
