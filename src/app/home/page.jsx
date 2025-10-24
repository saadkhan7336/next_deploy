"use client";

import { onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { auth } from "../config/config";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
      {user ? (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 w-[90%] max-w-md text-center">
          <h2 className="text-3xl font-bold mb-4">
            Welcome, <span className="text-yellow-300">{user.email}</span>
          </h2>
          <p className="mb-6 text-gray-200">You are logged in to your dashboard 🎉</p>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition duration-200 shadow-md"
          >
            Logout
          </button>
        </div>
      ) : (
        <p className="text-lg animate-pulse">Loading...</p>
      )}
    </div>
  );
}
