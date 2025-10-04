"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { AuthFormProps } from "@/types/auth";
import { Eye, EyeOff } from "lucide-react"

function AuthForm({ mode, onSubmit, onCheckNickname }: AuthFormProps) {
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [nicknameStatus, setNicknameStatus] = useState<null | string>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const nickname = formData.get("nickname") as string | undefined;

    if (mode === "signup" && password !== passwordConfirm) {
      setNicknameStatus("비밀번호가 일치하지 않습니다.");
      return;
    }

    onSubmit({ email, password, nickname });
  };

  // 닉네임 중복확인
  const handleNicknameCheck = async (nickname: string) => {
    if (!onCheckNickname) return;
    const available = await onCheckNickname(nickname);
    setNicknameStatus(
      available
        ? "✅ 사용 가능한 닉네임입니다."
        : "❌ 이미 사용 중인 닉네임입니다."
    );
  };

  return (
    <div className="flex items-center justify-center text-blue-300">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-blue-600">
          {mode === "login" ? "로그인" : "회원가입"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 회원가입 전용 필드 */}
          {mode === "signup" && (
            <div>
              <div className="flex space-x-2">
                <input
                  name="nickname"
                  type="text"
                  placeholder="닉네임"
                  className="flex-1 rounded-lg border px-4 py-2 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 placeholder:text-blue-300"
                  required
                />
                <button
                  type="button"
                  onClick={() => {
                    const nicknameInput =
                      document.querySelector<HTMLInputElement>(
                        "input[name=nickname]"
                      );
                    if (nicknameInput?.value) {
                      handleNicknameCheck(nicknameInput.value);
                    }
                  }}
                  className="px-3 py-2 bg-blue-500 rounded hover:bg-blue-700 text-white"
                >
                  중복확인
                </button>
              </div>
              {nicknameStatus && (
                <p
                  className={`text-sm mt-1 ${
                    nicknameStatus.includes("✅")
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {nicknameStatus}
                </p>
              )}
            </div>
          )}

          {/* 이메일 */}
          <input
            name="email"
            type="email"
            placeholder="이메일"
            className="w-full rounded-lg border px-4 py-2 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 placeholder:text-blue-300"
            required
          />

          {/* 비밀번호 */}
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border px-4 py-2 pr-10 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 placeholder:text-blue-300"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* 비밀번호 확인 (회원가입 전용) */}
          {mode === "signup" && (
            <div className="relative">
              <input
                type={showPasswordConfirm ? "text" : "password"}
                placeholder="비밀번호 확인"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                className="w-full rounded-lg border px-4 py-2 pr-10 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 placeholder:text-blue-300"
                required
              />
              <button
                type="button"
                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPasswordConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-500 py-2 font-semibold text-white shadow hover:bg-blue-600 transition"
          >
            {mode === "login" ? "로그인" : "회원가입"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default AuthForm;
