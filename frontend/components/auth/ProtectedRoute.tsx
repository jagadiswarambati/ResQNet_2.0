"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import {
  useAuth,
  type UserRole,
} from "@/contexts/AuthContext";

type ProtectedRouteProps = {
  children: ReactNode;
  allowedRoles?: UserRole[];
};

export function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const router = useRouter();

  const {
    user,
    isAuthenticated,
    isLoading,
  } = useAuth();

  const hasRequiredRole =
    !allowedRoles ||
    (user !== null && allowedRoles.includes(user.role));

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (!hasRequiredRole) {
      router.replace("/unauthorized");
    }
  }, [
    isAuthenticated,
    isLoading,
    hasRequiredRole,
    router,
  ]);

  // Authentication is still being checked
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Checking authentication...
        </p>
      </div>
    );
  }

  // Prevent protected content flashing before redirect
  if (!isAuthenticated || !hasRequiredRole) {
    return null;
  }

  return <>{children}</>;
}