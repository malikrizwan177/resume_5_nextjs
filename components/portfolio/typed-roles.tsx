"use client";

import { ReactTyped } from "react-typed";

export function TypedRoles({ roles }: { roles: string[] }) {
  return <ReactTyped strings={roles} typeSpeed={70} backSpeed={80} loop />;
}
