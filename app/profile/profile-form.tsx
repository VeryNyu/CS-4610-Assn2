"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

export default function ProfileForm({ profile }: any) {
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [email, setEmail] = useState(profile?.email || "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    profile?.avatar_url || null
  );
  const [message, setMessage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);

      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    let avatarUrl = profile.avatar_url;

    if (file) {
      const fileName = `${profile.id}-${Date.now()}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(fileName, file);

      if (uploadError) {
        setMessage(uploadError.message);
        return;
      }

      const { data } = supabase.storage
        .from("avatars")
        .getPublicUrl(fileName);

      avatarUrl = data.publicUrl;
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        email,
        avatar_url: avatarUrl,
      })
      .eq("id", profile.id);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Profile updated successfully.");
    }
  };

  return (
    <form
      onSubmit={handleUpdate}
      className="bg-zinc-900 p-8 rounded w-96 space-y-4"
    >
      <h1 className="text-xl font-bold">Profile</h1>

      {preview && (
        <img
          src={preview}
          alt="Avatar"
          className="w-24 h-24 rounded-full object-cover mx-auto"
        />
      )}

      <div>
        <label className="block text-sm mb-1">Avatar</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 bg-black border border-gray-700 rounded"
        />
      </div>

      <div className="text-sm text-gray-400">
        <p>Created At: {new Date(profile.created_at).toLocaleString()}</p>
        <p>Updated At: {new Date(profile.updated_at).toLocaleString()}</p>
      </div>

      {message && <p className="text-green-500">{message}</p>}

      <button
        type="submit"
        className="w-full bg-white text-black p-2 rounded"
      >
        Update Profile
      </button>
    </form>
  );
}