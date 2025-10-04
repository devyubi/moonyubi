// auth 콜백페이지

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    // Supabase가 리디렉션 시 URL에 access_token / type 쿼리 붙여줌
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("세션 불러오기 실패:", error);
        router.push("/login?error=callback_failed");
        return;
      }
      if (data?.session) {
        // 인증 성공 시 → 메인으로 보내거나 원하는 페이지
        router.push("/");
      } else {
        router.push("/login?error=no_session");
      }
    });
  }, [router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-lg">이메일 인증 확인 중입니다...</p>
    </div>
  );
}
