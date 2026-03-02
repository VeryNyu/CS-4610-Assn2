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

// export function LogoutButton() {
//   const router = useRouter()
//   const [isLoggingOut, setIsLoggingOut] = useState(false)

//   const handleLogout = async () => {
//     setIsLoggingOut(true)

//     try {
//       const supabase = createBrowserClient(
//         process.env.NEXT_PUBLIC_SUPABASE_URL!,
//         process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
//       )
//       const { error } = await supabase.auth.signOut()

//       if (error) {
//         console.error('Logout error:', error)
//         setIsLoggingOut(false)
//         return
//       }

//       router.push('/')
//       router.refresh()
//     } catch (err) {
//       console.error('Unexpected logout error:', err)
//       setIsLoggingOut(false)
//     }
//   }

//   return (
//     <button
//       onClick={handleLogout}
//       disabled={isLoggingOut}
//       className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//     >
//       {isLoggingOut ? 'Logging out...' : 'Logout'}
//     </button>
//   )
// }