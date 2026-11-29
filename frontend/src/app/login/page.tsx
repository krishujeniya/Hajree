"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { LoginPage } from "../../views/auth/LoginPage";

export default function LoginRoute() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) router.replace("/app");
  }, [user, router]);

  return <LoginPage onSwitchToRegister={() => router.push("/register")} />;
}
