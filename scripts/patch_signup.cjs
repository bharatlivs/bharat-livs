const fs = require('fs');

let loginStr = fs.readFileSync('src/screens/LoginScreen.tsx', 'utf8');

loginStr = loginStr.replace(
  /if \(mode === 'signup' && role === 'customer'\) \{\n            const \{ error \} = await supabase\.auth\.signUp\(\{\n               email: cleanEmail,\n               password,\n               options: \{ data: \{ full_name: fullName\.trim\(\) \} \}\n            \}\);\n            if \(error\) throw error;\n        \} else \{/g,
  `if (mode === 'signup' && role === 'customer') {
            const { error } = await supabase.auth.signUp({
               email: cleanEmail,
               password,
               options: { data: { full_name: fullName.trim() } }
            });
            if (error) throw error;
            
            // On successful signup, just switch back to the login tab and ask them to verify email or sign in
            setMode('login');
            setSuccessMessage('Account created successfully! Please sign in.');
            setIsLoading(false);
            return;
        } else {`
);

fs.writeFileSync('src/screens/LoginScreen.tsx', loginStr);
console.log("Signup flow patched.");
