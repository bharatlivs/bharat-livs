const fs = require('fs');

// 1. Update useAuthStore.ts
let authStore = fs.readFileSync('src/stores/useAuthStore.ts', 'utf-8');

authStore = authStore.replace(
  /requestOTP: \(phone: string\) => Promise<boolean>;\n  verifyOTP: \(phone: string, otp: string\) => Promise<boolean>;/,
  `requestOTP: (phone: string) => Promise<boolean>;
  verifyOTP: (phone: string, otp: string) => Promise<boolean>;
  requestEmailOTP: (email: string) => Promise<boolean>;
  verifyEmailOTP: (email: string, otp: string) => Promise<boolean>;`
);

authStore = authStore.replace(
  /verifyOTP: async \(phone: string, otp: string\) => \{/,
  `requestEmailOTP: async (email: string) => {
      if (!isBackendConfigured) {
        console.warn('Backend not configured. Aborting requestEmailOTP.');
        return false;
      }
      const { error } = await supabase.auth.signInWithOtp({ email });
      if (error) {
        console.error('Email OTP Request Error:', error.message);
        return false;
      }
      return true;
    },
    
    verifyEmailOTP: async (email: string, otp: string) => {
      if (!isBackendConfigured) {
         console.warn('Backend not configured. Aborting verifyEmailOTP.');
         return false;
      }

      const { data, error } = await supabase.auth.verifyOtp({ email, token: otp, type: 'email' });
      
      if (error || !data.user) {
        console.error('Email OTP Verify Error:', error?.message);
        return false;
      }
      
      const customerUser = {
        id: data.user.id,
        fullName: 'Verified Customer', 
        email: data.user.email || email,
        phone: data.user.phone || '',
        isPhoneVerified: !!data.user.phone_confirmed_at,
        role: 'customer',
        createdAt: data.user.created_at,
        emailVerified: true
      };
      
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(customerUser));
      localStorage.setItem(AUTH_COMPLETED_KEY, 'true');
      set({ user: customerUser, isGuest: false, hasCompletedAuth: true });
      return true;
    },

    verifyOTP: async (phone: string, otp: string) => {`
);

fs.writeFileSync('src/stores/useAuthStore.ts', authStore);


// 2. Update CheckoutScreen.tsx guard to allow emailVerified
let checkout = fs.readFileSync('src/screens/CheckoutScreen.tsx', 'utf-8');
checkout = checkout.replace(
  /if \(\!user \|\| \!user\.isPhoneVerified\) \{/,
  `if (!user || (!user.isPhoneVerified && !user.emailVerified)) {`
);
checkout = checkout.replace(
  /To ensure secure deliveries, please verify your Swedish mobile number before checking out\./,
  `To ensure secure deliveries, please verify your mobile number or email address before checking out.`
);
checkout = checkout.replace(
  /<span>Verify Mobile Number<\/span>/,
  `<span>Verify Account<\/span>`
);
fs.writeFileSync('src/screens/CheckoutScreen.tsx', checkout);


// 3. Update Edge Function to allow email verification
let edgeFunc = fs.readFileSync('supabase/functions/create-payment-intent/index.ts', 'utf-8');
edgeFunc = edgeFunc.replace(
  /const hasVerifiedPhone = user\.phone && user\.phone_confirmed_at;/,
  `const hasVerifiedPhone = user.phone && user.phone_confirmed_at;
    const hasVerifiedEmail = user.email && user.email_confirmed_at;`
);
edgeFunc = edgeFunc.replace(
  /const \{ data: profile \} = await supabaseClient\.from\('customer_profiles'\)\.select\('is_phone_verified'\)\.eq\('id', user\.id\)\.single\(\);/,
  `const { data: profile } = await supabaseClient.from('customer_profiles').select('is_phone_verified, is_email_verified').eq('id', user.id).single();`
);
edgeFunc = edgeFunc.replace(
  /if \(\!hasVerifiedPhone && \!profile\?\.is_phone_verified\) \{/,
  `if (!hasVerifiedPhone && !profile?.is_phone_verified && !hasVerifiedEmail && !profile?.is_email_verified) {`
);
edgeFunc = edgeFunc.replace(
  /throw new Error\('Unverified mobile number\. Order creation rejected\.'\);/,
  `throw new Error('Unverified account. Order creation rejected.');`
);
fs.writeFileSync('supabase/functions/create-payment-intent/index.ts', edgeFunc);

console.log("Successfully patched AuthStore, Checkout, and Edge Function.");
