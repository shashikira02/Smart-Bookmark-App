"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import useAuth from "@/hooks/useAuth";
import LogoutButton from "@/components/auth/LogoutButton";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  if (loading) return <p>Loading...</p>;
  if (!user) return null;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        Welcome {user?.user_metadata?.full_name}
      </h2>
      <LogoutButton />
      <p>Your bookmarks will appear here.</p>
    </div>
  );
}
