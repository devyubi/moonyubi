// 사용자 역할 ENUM 타입
export type UserRole = "user" | "admin";

export interface UserProfile {
  id: string;
  nickname: string;
  avatar_url: string | null;
  user_intro: string | null;
  role: UserRole;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: UserProfile;
        Insert: Omit<UserProfile, "created_at">;
        Update: Partial<UserProfile>;
      };
    };
  };
}