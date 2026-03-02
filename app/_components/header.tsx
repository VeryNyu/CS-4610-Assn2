import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/app/_components/buttons";
import { getUser } from "@/app/utils/auth";

export default async function Header() {
  const supabase = createClient();
  const { user } = await getUser();

  return (
    <header className="flex justify-between items-center p-4 border-b border-gray-800">
      <Link href="/">Home</Link>

      <div className="space-x-4">
        {!user ? (
          <>
            <Link href="/signin">Login</Link>
            <Link href="/signup">Sign Up</Link>
          </>
        ) : (
          <SignOutButton />
        )}
      </div>
    </header>
  );
}