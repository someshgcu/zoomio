import type { Metadata } from "next";
import AuthCard from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Create account — Zoomio",
  description: "Create a free Zoomio account to build 360° virtual tours.",
};

export default function SignupPage() {
  return <AuthCard mode="signup" />;
}
