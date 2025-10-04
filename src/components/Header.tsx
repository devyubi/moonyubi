"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { User, Session, AuthChangeEvent } from "@supabase/supabase-js";
import type { UserProfile } from "@/types/db";

function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [nickname, setNickname] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  const router = useRouter();

  useEffect(() => {
    if (!supabase) return;

    // 현재 세션 가져오기
    supabase.auth
      .getSession()
      .then(({ data }: { data: { session: Session | null } }) => {
        const currentUser = data.session?.user ?? null;
        setUser(currentUser);

        if (currentUser) {
          supabase
            .from("user_profiles")
            .select("nickname")
            .eq("id", currentUser.id)
            .single()
            .then(({ data, error }) => {
              if (!error && data) {
                const profile = data as UserProfile;
                setNickname(profile.nickname);
              }
            });
        }
      });

    // 로그인/로그아웃 이벤트 구독
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      async (_event: AuthChangeEvent, session: Session | null) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);

        if (currentUser) {
          const { data, error } = await supabase
            .from("user_profiles")
            .select("nickname")
            .eq("id", currentUser.id)
            .single();

          if (!error && data) {
            const profile = data as UserProfile;
            setNickname(profile.nickname);
          }
        } else {
          setNickname("");
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // 로그아웃
  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setNickname("");
    router.push("/"); // 홈으로 이동
  };

  // 검색
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!search.trim()) return;
    router.push(`/search?query=${encodeURIComponent(search)}`);
    setSearch("");
  };

  return (
    <header className="flex justify-between items-center px-6 py-4 border-b bg-white text-gray-800 dark:bg-neutral-900 dark:text-gray-100">
      {/* 로고 + 검색 */}
      <div className="flex gap-2 items-center w-full max-w-3xl">
        <Link
          href="/"
          className="text-xl font-bold hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          Moonyubi
        </Link>

        {/* 검색창 */}
        <form onSubmit={handleSearch} className="flex-1 mx-6">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="검색어를 입력하세요."
              className="w-full rounded-lg border px-4 py-2 pr-10 
                         bg-white text-gray-800 
                         dark:bg-neutral-800 dark:text-gray-100
                         focus:border-blue-500 dark:focus:border-blue-400
                         focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-600"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-white"
            >
              <Search size={18} />
            </button>
          </div>
        </form>
      </div>

      {/* 사용자 메뉴 */}
      <div className="flex gap-3 items-center">
        {user ? (
          <>
            <span className="text-sm font-medium">{nickname || "사용자"}</span>
            <button
              onClick={handleLogout}
              className="text-red-500 dark:text-red-400 hover:underline"
            >
              로그아웃
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="text-blue-500 dark:text-blue-400 hover:underline"
          >
            로그인
          </Link>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;
