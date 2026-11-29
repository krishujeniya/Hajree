"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { RegisterPage } from "../../views/auth/RegisterPage";

export default function RegisterRoute() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) router.replace("/app");
  }, [user, router]);

  return <RegisterPage onSwitchToLogin={() => router.push("/login")} />;
}
