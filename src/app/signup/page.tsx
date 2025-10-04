"use client";

import AuthForm from "@/components/auth/AuthForm";
import { useAuth } from "@/components/auth/useAuth";
import Modal from "@/components/common/Modal";
import { SignupFormData } from "@/types/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const { signup, checkNickname } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const handleSignup = async ({
    email,
    password,
    nickname,
  }: SignupFormData) => {
    try {
      if (!nickname) throw new Error("닉네임을 입력해주세요.");

      await signup(email, password, nickname);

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

  const handleCloseModal = () => {
    setModalOpen(false);

    if (isSuccess) {
      router.push("/login");
    }
  };

  return (
    <>
      <AuthForm
        mode="signup"
        onSubmit={handleSignup}
        onCheckNickname={checkNickname}
      />
      <Modal
        isOpen={modalOpen}
        message={modalMsg}
        success={isSuccess}
        onClose={handleCloseModal}
      />
    </>
  );
}
