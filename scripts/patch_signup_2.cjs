const fs = require('fs');

let loginStr = fs.readFileSync('src/screens/LoginScreen.tsx', 'utf8');

loginStr = loginStr.replace(
  /const \[errorMessage, setErrorMessage\] = useState<string \| null>\(null\);/,
  `const [errorMessage, setErrorMessage] = useState<string | null>(null);\n  const [successMessage, setSuccessMessage] = useState<string | null>(null);`
);

// Add the UI element to render the success message
loginStr = loginStr.replace(
  /\{errorMessage && \(\n                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-800 leading-snug animate-shake">\n                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" \/>\n                  <div><strong className="font-bold block">Notice:<\/strong><span>\{errorMessage\}<\/span><\/div>\n                <\/div>\n              \)\}/,
  `{errorMessage && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-800 leading-snug animate-shake">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div><strong className="font-bold block">Notice:</strong><span>{errorMessage}</span></div>
                </div>
              )}

              {successMessage && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900 leading-snug">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div><strong className="font-bold block">Success:</strong><span>{successMessage}</span></div>
                </div>
              )}`
);


fs.writeFileSync('src/screens/LoginScreen.tsx', loginStr);
console.log("Signup flow patched fully.");
