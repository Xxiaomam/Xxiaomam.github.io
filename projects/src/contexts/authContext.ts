import React from 'react';
import { createContext } from "react";

// 用户类型定义
export interface User {
  id: string;
  username: string;
  email: string;
  phone?: string;
  avatar?: string;
  lastLogin?: string;
  registerDate?: string;
  isAdmin?: boolean;
  password?: string; // 为了方便本地测试，添加可选的密码字段
  isVIP?: boolean; // VIP会员标识
  vipExpiry?: string; // VIP过期日期
  vipExpiryDate?: string; // VIP过期日期（兼容旧字段）
  points?: number; // 积分
  inviteCode?: string; // 邀请码
  inviteCount?: number; // 邀请人数
  invitedBy?: string; // 被谁邀请
  dailyUsage?: { // 每日使用次数
    selfHealingWorkshop: { count: number; date: string }; // 自愈工坊
    bookSummary: { count: number; date: string }; // 书籍提炼
    aiAssistant: { count: number; date: string }; // AI透透
  };
}

// 认证上下文类型定义
interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  setIsAuthenticated: (value: boolean) => void;
  setUser: (user: User | null) => void;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  loginAdmin: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

// 默认上下文值
export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  setIsAuthenticated: () => {},
  setUser: () => {},
  login: async () => false,
  register: async () => false,
  loginAdmin: async () => false,
  logout: () => {},
  updateUser: () => {},
});