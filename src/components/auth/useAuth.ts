"use client";
import { supabase } from "@/lib/supabase";

export function useAuth() {
  const signup = async (email: string, password: string, nickname: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    const user = data.user;
    if (!user) throw new Error("회원가입 실패");

    const { error: profileError } = await supabase
      .from("user_profiles")
      .insert([{ id: user.id, nickname }]);
    if (profileError) throw profileError;

    return user;
  };

  const checkNickname = async (nickname: string) => {
    const { data, error } = await supabase
      .from("user_profiles")
      .select("id")
      .eq("nickname", nickname)
      .maybeSingle();

    if (error && error.code !== "PGRST116") throw error;
    return !data;
  };

  // ✅ 여기 login 함수 추가
  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data.user;
  };

  return { signup, login, checkNickname }; // ✅ login 포함
}
