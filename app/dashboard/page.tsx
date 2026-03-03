import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/app/utils/auth";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = createClient();
  const { user } = await getUser();

  if (!user) {
    redirect("/signin");
  }

  const { data: profile } = await (await supabase)
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="flex flex-col items-center mt-16 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {profile && (
        <div className="bg-zinc-900 p-6 rounded w-96 space-y-2">
          {profile.avatar_url && (
            <img
              src={profile.avatar_url}
              className="w-20 h-20 rounded-full object-cover"
            />
          )}

          <p>Email: {profile.email}</p>
          <p>
            Created:{" "}
            {new Date(profile.created_at).toLocaleDateString()}
          </p>
        </div>
      )}

      <div className="flex gap-4">
        <Link
          href="/profile"
          className="bg-white text-black px-4 py-2 rounded"
        >
          Edit Profile
        </Link>
      </div>
    </div>
  );
}