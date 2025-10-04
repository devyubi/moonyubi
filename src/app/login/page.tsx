"use client";

import { useState } from "react";
import { useAuth } from "@/components/auth/useAuth";
import AuthForm from "@/components/auth/AuthForm";
import Modal from "@/components/common/Modal";
import { LoginFormData, SignupFormData } from "@/types/auth";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const { login, signup, checkNickname } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const redirect = searchParams.get("redirect") || "/";

  // 로그인
  const handleLogin = async ({ email, password }: LoginFormData) => {
    try {
      await login(email, password);
      router.push(redirect); // 로그인 후 원래 페이지 or 메인
    } catch (err: unknown) {
      if (err instanceof Error) {
        setModalMsg(`로그인 실패: ${err.message}`);
      } else {
        setModalMsg("로그인 실패: 알 수 없는 오류가 발생했습니다.");
      }
      setIsSuccess(false);
      setModalOpen(true);
    }
  };

  // 회원가입
  const handleSignup = async ({
    email,
    password,
    nickname,
  }: SignupFormData) => {
    try {
      if (!nickname) throw new Error("닉네임을 입력해주세요.");
      await signup(email, password, nickname);

      // 회원가입 성공 모달
      setModalMsg("회원가입 성공! 이메일을 확인해주세요.");
      setIsSuccess(true);
      setModalOpen(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setModalMsg(`회원가입 실패: ${err.message}`);
      } else {
        setModalMsg("회원가입 실패: 알 수 없는 오류가 발생했습니다.");
      }
      setIsSuccess(false);
      setModalOpen(true);
    }
  };

  // 모달 닫기
  const handleCloseModal = () => {
    setModalOpen(false);
    if (isSuccess) {
      router.push("/login"); // 성공 시 로그인 페이지로 이동
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 flex justify-center space-x-6 text-lg font-semibold">
          <button
            onClick={() => setMode("login")}
            className={`pb-1 border-b-2 ${
              mode === "login"
                ? "border-blue-500 text-blue-500"
                : "border-transparent text-gray-400"
            }`}
          >
            로그인
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`pb-1 border-b-2 ${
              mode === "signup"
                ? "border-blue-500 text-blue-500"
                : "border-transparent text-gray-400"
            }`}
          >
            회원가입
          </button>
        </div>

        {mode === "login" ? (
          <AuthForm mode="login" onSubmit={handleLogin} />
        ) : (
          <AuthForm
            mode="signup"
            onSubmit={handleSignup}
            onCheckNickname={checkNickname}
          />
        )}
      </div>

      {/* 모달 */}
      <Modal
        isOpen={modalOpen}
        message={modalMsg}
        success={isSuccess}
        onClose={handleCloseModal}
      />
    </div>
  );
}
