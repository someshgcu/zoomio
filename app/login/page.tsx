import type { Metadata } from "next";
import AuthCard from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Sign in — Zoomio",
  description: "Sign in to your Zoomio 360° virtual tour studio.",
};

export default function LoginPage() {
  return <AuthCard mode="login" />;
}
