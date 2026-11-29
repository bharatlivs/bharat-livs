import { create } from 'zustand';
import { CustomerUser } from '../types';
import { supabase } from '../config/supabase';

interface AuthState {
  user: CustomerUser | null;
  isGuest: boolean;
  hasCompletedAuth: boolean;
  isBackendConfigured: boolean;
  
  // Actions
  continueAsGuest: () => void;
  signOut: () => void;
  setUser: (user: CustomerUser | null) => void;
  refreshSession: () => Promise<void>;
  
  // Update Profile
  updateProfilePhone: (phone: string) => Promise<boolean>;
  
  // OTP Auth
  requestOTP: (phone: string) => Promise<boolean>;
  verifyOTP: (phone: string, otp: string) => Promise<boolean>;
  requestEmailOTP: (email: string) => Promise<boolean>;
  verifyEmailOTP: (email: string, otp: string) => Promise<boolean>;
}

const isBackendConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && 
  import.meta.env.VITE_SUPABASE_ANON_KEY &&
  !import.meta.env.VITE_SUPABASE_URL.includes('your-project-id')
);

const AUTH_USER_KEY = 'bharat_livs_customer_user';
const AUTH_COMPLETED_KEY = 'bharat_livs_auth_completed';

export const useAuthStore = create<AuthState>((set) => {
  let initialUser: CustomerUser | null = null;
  let hasCompletedAuth = false;

  try {
    const saved = localStorage.getItem(AUTH_USER_KEY);
    if (saved) {
      initialUser = JSON.parse(saved);
      hasCompletedAuth = true;
    } else {
      hasCompletedAuth = localStorage.getItem(AUTH_COMPLETED_KEY) === 'true';
    }
  } catch {
    initialUser = null;
    hasCompletedAuth = false;
  }

  return {
    user: initialUser,
    isGuest: !initialUser,
    hasCompletedAuth,
    isBackendConfigured,

    continueAsGuest: () => {
      localStorage.setItem(AUTH_COMPLETED_KEY, 'true');
      set({ isGuest: true, hasCompletedAuth: true });
    },

    setUser: (user: CustomerUser | null) => {
      if (user) {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
        localStorage.setItem(AUTH_COMPLETED_KEY, 'true');
        set({ user, isGuest: false, hasCompletedAuth: true });
      } else {
        localStorage.removeItem(AUTH_USER_KEY);
        localStorage.removeItem(AUTH_COMPLETED_KEY);
        set({ user: null, isGuest: true, hasCompletedAuth: false });
      }
    },

    signOut: async () => {
      if (isBackendConfigured) {
        await supabase.auth.signOut();
      }
      localStorage.removeItem(AUTH_USER_KEY);
      localStorage.removeItem(AUTH_COMPLETED_KEY);
      set({ user: null, isGuest: true, hasCompletedAuth: false });
    },
    
    refreshSession: async () => {
       if (!isBackendConfigured) return;
       const { data: { session } } = await supabase.auth.getSession();
       if (session?.user) {
           const { data: profile } = await supabase.from('customer_profiles').select('*').eq('id', session.user.id).single();
           const { data: admin } = await supabase.from('admin_users').select('*').eq('id', session.user.id).maybeSingle();
           
           const role = admin ? 'admin' : 'customer';
           
           const customerUser: CustomerUser = {
             id: session.user.id,
             fullName: profile?.full_name || 'Customer', 
             email: session.user.email || '',
             phone: profile?.phone || session.user.phone || '',
             isPhoneVerified: !!profile?.is_phone_verified,
             role: role as any,
             createdAt: session.user.created_at,
             emailVerified: !!profile?.is_email_verified
           };
           
           localStorage.setItem(AUTH_USER_KEY, JSON.stringify(customerUser));
           localStorage.setItem(AUTH_COMPLETED_KEY, 'true');
           set({ user: customerUser, isGuest: false, hasCompletedAuth: true });
       }
    },
    
    updateProfilePhone: async (phone: string) => {
        if (!isBackendConfigured) return false;
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return false;
        // In Supabase, updateUser triggers SMS verification if phone provider is enabled
        const { error } = await supabase.auth.updateUser({ phone });
        if (error) {
           console.error("Update Phone Error:", error.message);
           return false;
        }
        return true;
    },

    requestOTP: async (phone: string) => {
      if (!isBackendConfigured) return false;
      const { error } = await supabase.auth.signInWithOtp({ phone });
      return !error;
    },
    
    requestEmailOTP: async (email: string) => {
      if (!isBackendConfigured) return false;
      const { error } = await supabase.auth.signInWithOtp({ email });
      return !error;
    },
    
    verifyEmailOTP: async (email: string, otp: string) => {
      if (!isBackendConfigured) return false;
      const { error } = await supabase.auth.verifyOtp({ email, token: otp, type: 'email' });
      return !error;
    },

    verifyOTP: async (phone: string, otp: string) => {
      if (!isBackendConfigured) return false;
      // Depending on whether this is an initial login vs a profile update, verifyOtp type is 'sms' or 'phone_change'
      // By default signInWithOtp uses 'sms'
      const { error } = await supabase.auth.verifyOtp({ phone, token: otp, type: 'sms' });
      return !error;
    }
  };
});
