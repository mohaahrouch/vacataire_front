"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchProfile, logoutUser } from "../../lib/api";
import { getToken, clearToken } from "../../lib/auth";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = getToken();
    if (!token) return router.push("/login");

    fetchProfile(token).then((data) => {
      if (data.id) setUser(data);
      else {
        clearToken();
        router.push("/login");
      }
    });
  }, []);

  const handleLogout = async () => {
    await logoutUser(getToken());
    clearToken();
    router.push("/login");
  };

  if (!user) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-md w-96 space-y-4">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white p-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
