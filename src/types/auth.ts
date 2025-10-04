// 로그인 폼 데이터
export interface LoginFormData {
  email: string;
  password: string;
}

// 회원가입 폼 데이터
export interface SignupFormData {
  email: string;
  password: string;
  nickname?: string;
}

// AuthForm 컴포넌트 Props
export interface AuthFormProps {
  mode: "login" | "signup";
  onSubmit: (form: LoginFormData | SignupFormData) => void;
  onCheckNickname?: (nickname: string) => Promise<boolean>;
}
