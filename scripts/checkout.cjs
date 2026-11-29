const fs = require('fs');

let checkoutStr = fs.readFileSync('src/screens/CheckoutScreen.tsx', 'utf8');

checkoutStr = checkoutStr.replace(
  /if \(!user \|\| \(!isEmailVerified && !isPhoneVerified\)\) \{/,
  `const isEmailVerified = user?.emailVerified;
  const isPhoneVerified = user?.isPhoneVerified;

  if (!user || !isEmailVerified) {
    return (
      <div className="max-w-md mx-auto p-6 text-center space-y-4 pt-20">
        <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto text-rose-600 shadow-sm">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-stone-900 font-serif tracking-tight">Account Verification Required</h2>
        <p className="text-sm text-stone-600 leading-relaxed max-w-sm mx-auto">
          To ensure secure deliveries, please sign in and verify your email address before checking out.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="mt-4 py-3.5 px-8 w-full bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-sm rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 border border-forest-800"
        >
          <Lock className="w-4 h-4" />
          <span>Sign In & Verify Account</span>
        </button>
      </div>
    );
  }

  if (user && !isPhoneVerified) {`
);

fs.writeFileSync('src/screens/CheckoutScreen.tsx', checkoutStr);
console.log("Checkout dual auth patched");
