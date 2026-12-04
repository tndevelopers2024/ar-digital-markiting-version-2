"use client";
import { usePathname } from "next/navigation";

export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().split("/")[1] === "admin" ? null : children;
}
