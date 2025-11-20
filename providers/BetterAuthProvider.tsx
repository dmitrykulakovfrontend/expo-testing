import React, { useEffect } from "react";
import { authClient } from "../lib/auth-client";
import { View, Text, StyleSheet } from "react-native";
import { usePathname, useRouter } from "expo-router";

const PUBLIC = ["/auth", "/sign-up", "/forgot-password"];

export function BetterAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, isPending } = authClient.useSession();
  console.log("BetterAuthProvider:", session);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;

    const isAuthenticated = !!session;
    const isAuthRoute = PUBLIC.includes(pathname);

    if (!isAuthenticated && !isAuthRoute) {
      router.replace("/auth");
      return;
    }

    if (isAuthenticated && isAuthRoute) {
      router.replace("/");
    }
  }, [session, isPending, pathname, router]);

  return children;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    display: "flex",
    padding: 20,
    gap: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#360E93",
    textAlign: "left",
    alignSelf: "flex-start",
  },
});
