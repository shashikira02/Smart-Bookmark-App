"use client";

import { supabase } from "@/lib/supabaseClient";

export default function LoginButton() {
  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    });
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
    >
      Login with Google
    </button>
  );
}
