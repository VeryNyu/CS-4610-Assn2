"use client";

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { createBrowserClient } from "@supabase/ssr";

export default function SignOutButton() {
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  return (
    <button onClick={handleSignOut}>
      Sign Out
    </button>
  );
}