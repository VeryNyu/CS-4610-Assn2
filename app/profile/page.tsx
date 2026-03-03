import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProfileForm from "./profile-form";
import { getUser } from "../utils/auth";

export default async function ProfilePage() {
  const supabase = createClient();

  const { user } = await getUser();

    if (!user) {
      redirect("/signin");
    }

  const { data: profile, error } = await (await supabase)
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    return <p>Error loading profile.</p>;
  }

  return (
    <div className="flex justify-center mt-12">
      <ProfileForm profile={profile} />
    </div>
  );
}