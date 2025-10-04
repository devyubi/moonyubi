"use client";
import { motion } from "framer-motion";

type ModalProps = {
  isOpen: boolean;
  message: string;
  success?: boolean;
  onClose: () => void;
};

export default function Modal({
  isOpen,
  message,
  success,
  onClose,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-xl w-full max-w-sm text-center">
        {/* 성공/실패 애니메이션 */}
        <div className="flex justify-center mb-4">
          {success ? (
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 52 52"
              className="w-16 h-16 text-green-500"
            >
              <motion.path
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 27l7 7 17-17"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </motion.svg>
          ) : (
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 52 52"
              className="w-16 h-16 text-red-500"
            >
              <motion.line
                x1="16"
                y1="16"
                x2="36"
                y2="36"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
              <motion.line
                x1="36"
                y1="16"
                x2="16"
                y2="36"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, ease: "easeInOut", delay: 0.2 }}
              />
            </motion.svg>
          )}
        </div>

        {/* 메시지 */}
        <p className="mb-4 text-gray-800 dark:text-gray-200 font-medium">
          {message}
        </p>

        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className={`w-full py-2 rounded-lg font-semibold shadow 
            ${
              success
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-red-500 hover:bg-red-600 text-white"
            }
          `}
        >
          확인
        </button>
      </div>
    </div>
  );
}
