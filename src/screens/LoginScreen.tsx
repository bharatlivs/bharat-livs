import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  AlertCircle, 
  Store, 
  ArrowLeft,
  Mail,
  Lock,
  UserCircle,
  ShieldCheck,
  Eye,
  EyeOff,
  User,
  Loader2,
  Check
} from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';

type Role = 'customer' | 'admin';
type Mode = 'login' | 'signup';

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { continueAsGuest, refreshSession } = useAuthStore();

  const [role, setRole] = useState<Role>('customer');
  const [mode, setMode] = useState<Mode>('login');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const from = (location.state as any)?.from?.pathname || '/home';

  const handleGuestContinue = () => {
    continueAsGuest();
    navigate(from, { replace: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setIsLoading(true);
    
    // Attempting real Supabase password auth
    const { supabase, isSupabaseConfigured } = await import('../config/supabase');
    
    if (!isSupabaseConfigured) {
        setErrorMessage('Database connection not configured. Please supply Supabase URL and Key.');
        setIsLoading(false);
        return;
    }
    
    try {
        if (mode === 'signup') {
            const { data: authData, error } = await supabase.auth.signUp({
               email: cleanEmail,
               password,
               options: { data: { full_name: fullName.trim() } }
            });
            if (error) throw error;
            
            // TEMPORARY BYPASS: If signing up as Admin, auto-insert into admin_users table
            if (role === 'admin' && authData?.user) {
                const { error: adminInsertError } = await supabase
                    .from('admin_users')
                    .insert({ id: authData.user.id, email: cleanEmail, role: 'admin' });
                if (adminInsertError) console.error("Could not auto-add admin:", adminInsertError);
            }
            
            // On successful signup, just switch back to the login tab and ask them to verify email or sign in
            setMode('login');
            setSuccessMessage('Account created successfully! Please verify your email and sign in.');
            setIsLoading(false);
            return;
        } else {
            const { error } = await supabase.auth.signInWithPassword({
               email: cleanEmail,
               password
            });
            if (error) throw error;
        }
        
        // Sync the profile down from the real database into Zustand
        await refreshSession();
        
        // Route correctly based on requested role
        const { user } = useAuthStore.getState();
        if (role === 'admin') {
            if (user?.role === 'admin') {
                navigate('/admin', { replace: true });
            } else {
                setErrorMessage('You do not have administrative privileges.');
                await useAuthStore.getState().signOut();
            }
        } else {
            navigate(from, { replace: true });
        }
        
    } catch (err: any) {
        setErrorMessage(err.message || 'Authentication failed.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col justify-between selection:bg-amber-100 selection:text-stone-950">
      
      {/* Top Mobile Bar */}
      <header className="lg:hidden bg-[#fefdfb] border-b border-[#e8ded0] px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate('/home')}
          className="flex items-center gap-2 text-xs font-bold text-stone-700 hover:text-stone-950"
        >
          <ArrowLeft className="w-4 h-4 text-forest-800" />
          <span>Back to Store</span>
        </button>

        <div className="flex items-center gap-1.5 font-serif font-black text-stone-950 text-sm">
          <span>BHARAT</span>
          <span className="text-forest-800">Livs</span>
        </div>

        <button
          onClick={handleGuestContinue}
          className="text-xs font-bold text-[#8a681c] hover:underline"
        >
          Guest
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col lg:flex-row items-stretch max-w-7xl mx-auto w-full my-auto lg:p-8">
        
        {/* Left Column */}
        <div className="hidden lg:flex lg:w-1/2 relative rounded-[36px] overflow-hidden border border-[#165a48]/60 bg-gradient-to-br from-[#022c22] via-[#053d30] to-[#02221a] text-white p-10 xl:p-12 flex-col justify-between shadow-2xl mr-4">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero/grocery-bag-delivery.jpg"
              alt="Fresh Indian groceries delivered in Sweden"
              className="w-full h-full object-cover filter brightness-[0.45] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#022c22] via-[#022c22]/85 to-transparent pointer-events-none" />
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-[#c59b27] rounded-xl flex items-center justify-center shadow-lg border border-[#e6bd48]">
                <Store className="w-5 h-5 text-stone-950" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-black text-xl leading-none tracking-tight">
                  BHARAT <span className="text-amber-300">Livs</span>
                </span>
                <span className="block text-[10px] uppercase tracking-[0.18em] font-extrabold text-[#c59b27]">
                  Sweden's Indian Supermarket
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-amber-300/80 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
              Solna • Södertälje • Järfälla
            </span>
          </div>

          <div className="relative z-10 space-y-4 my-auto py-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-bold text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>A Little Taste of Home</span>
            </div>

            <h2 className="text-3xl xl:text-4xl font-black font-serif tracking-tight leading-[1.15] text-white">
              The warmth of an authentic Indian kitchen, delivered across Sweden.
            </h2>

            <p className="text-xs xl:text-sm text-stone-200 leading-relaxed font-normal max-w-md">
              Sign in to manage your grocery delivery addresses, view branch-isolated order receipts, and reorder authentic spices, basmati rice, and fresh paneer with a single tap.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-8 py-8 lg:py-4">
          <div className="max-w-md w-full mx-auto space-y-6">
            
            <div className="hidden lg:flex items-center justify-between">
              <button onClick={() => navigate('/home')} className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-stone-950 transition-colors">
                <ArrowLeft className="w-4 h-4 text-forest-800" />
                <span>Return to Storefront</span>
              </button>
              <button onClick={handleGuestContinue} className="text-xs font-bold text-[#8a681c] hover:underline">
                Continue as Guest →
              </button>
            </div>

            <div className="bg-[#fefdfb] rounded-[28px] border border-[#e8ded0] p-6 sm:p-8 shadow-sm space-y-6">
              
              <div className="flex bg-[#f0e8d8] p-1 rounded-2xl border border-[#e4d8c2] mb-2">
                <button
                  type="button"
                  onClick={() => { setRole('customer'); setMode('login'); setErrorMessage(null); }}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${role === 'customer' ? 'bg-forest-900 text-amber-300 shadow-xs' : 'text-stone-600 hover:text-stone-900'}`}
                >
                  <UserCircle className="w-3.5 h-3.5" /> Customer
                </button>
                <button
                  type="button"
                  onClick={() => { setRole('admin'); setMode('login'); setErrorMessage(null); }}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${role === 'admin' ? 'bg-forest-900 text-amber-300 shadow-xs' : 'text-stone-600 hover:text-stone-900'}`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Admin
                </button>
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-black font-serif text-stone-950 tracking-tight">
                  {role === 'admin' ? 'Admin Portal' : (mode === 'login' ? 'Welcome Back' : 'Create Account')}
                </h1>
                <p className="text-xs text-stone-500">
                  {role === 'admin' ? 'Sign in to manage inventory, products, and orders.' : (mode === 'login' ? 'Enter your credentials to access your account.' : 'Join BHARAT Livs to track your orders easily.')}
                </p>
              </div>

              { (role === 'customer' || role === 'admin') && (
                <div className="flex border-b border-[#e8ded0]">
                  <button type="button" onClick={() => { setMode('login'); setErrorMessage(null); }} className={`flex-1 py-2 text-xs font-bold transition-all border-b-2 ${mode === 'login' ? 'border-forest-900 text-forest-900' : 'border-transparent text-stone-400 hover:text-stone-600'}`}>Sign In</button>
                  <button type="button" onClick={() => { setMode('signup'); setErrorMessage(null); }} className={`flex-1 py-2 text-xs font-bold transition-all border-b-2 ${mode === 'signup' ? 'border-forest-900 text-forest-900' : 'border-transparent text-stone-400 hover:text-stone-600'}`}>Sign Up</button>
                </div>
              )}

              {errorMessage && (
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
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                { mode === 'signup' && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-800">Full Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input type="text" required placeholder="e.g. Priya Sharma" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-[#f8f4ec] rounded-xl border border-[#e4d8c2] focus:outline-none focus:ring-2 focus:ring-forest-800/20 focus:border-forest-800 focus:bg-white text-stone-900 font-medium transition-all" />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-800">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input type="email" required placeholder={role === 'admin' ? "admin@bharatlivs.com" : "e.g. user@example.com"} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-[#f8f4ec] rounded-xl border border-[#e4d8c2] focus:outline-none focus:ring-2 focus:ring-forest-800/20 focus:border-forest-800 focus:bg-white text-stone-900 font-medium transition-all" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-800">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input type={showPassword ? "text" : "password"} required placeholder="••••••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-10 py-3 text-xs sm:text-sm bg-[#f8f4ec] rounded-xl border border-[#e4d8c2] focus:outline-none focus:ring-2 focus:ring-forest-800/20 focus:border-forest-800 focus:bg-white text-stone-900 font-medium transition-all" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="p-1.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition-colors">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                  </div>
                </div>

                <button type="submit" disabled={isLoading} className="w-full py-3.5 px-6 bg-forest-900 hover:bg-forest-800 disabled:opacity-50 text-amber-300 font-black text-xs sm:text-sm rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-forest-800">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>{role === 'admin' ? 'Access Admin Console' : (mode === 'login' ? 'Sign In' : 'Create Account')}</span><ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
