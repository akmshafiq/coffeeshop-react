import { FormEvent, useState } from 'react';
import { Eye, EyeOff, Lock, Moon, Sun, User } from 'lucide-react';
import { DEMO_ACCOUNTS } from '../data/coffeeItems';
import { CoffeeImage } from './CoffeeImage';

interface LoginScreenProps {
  onLoginSuccess: (username: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Login screen reproducing the C# WinForms LoginForm behavior:
 * - Validates non-empty username and password
 * - Checks credentials against DEMO_ACCOUNTS
 * - Displays clear error feedback on mismatch
 */
export function LoginScreen({ onLoginSuccess, isDark, onToggleTheme }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUser = username.trim();

    // Match classic WinForms empty-field validation
    if (!trimmedUser || !password) {
      setError('Please enter both your username and password.');
      return;
    }

    const matchedAccount = DEMO_ACCOUNTS.find(
      (acc) => acc.username.toLowerCase() === trimmedUser.toLowerCase() && acc.password === password
    );

    if (!matchedAccount) {
      setError('Invalid username or password. Try admin / 1234.');
      return;
    }

    setError(null);
    onLoginSuccess(matchedAccount.username);
  };

  const fillDemoCredentials = (demoUser: string, demoPass: string) => {
    setUsername(demoUser);
    setPassword(demoPass);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] dark:bg-[#16100C] text-[#2C1810] dark:text-[#F7EFE6] flex flex-col transition-colors duration-200">
      {/* Minimal top bar */}
      <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8">
        <span className="font-display text-2xl font-bold tracking-tight whitespace-nowrap shrink-0">
          Coffeeshop
        </span>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-[#5C3D2E] dark:text-[#D8C5B4] hover:bg-[#EFE7DC] dark:hover:bg-[#281D16] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span>{isDark ? 'Warm Cream' : 'Dark Roast'}</span>
        </button>
      </header>

      {/* Main split container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8 lg:py-12 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-[#FFFDF9] dark:bg-[#221812] border border-[#E6DDD0] dark:border-[#3A2B22] rounded-3xl overflow-hidden shadow-[0_18px_50px_-20px_rgba(44,24,16,0.16)]">
          {/* Editorial Coffeehouse Visual Column */}
          <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[540px]">
            <CoffeeImage
              src="/src/assets/images/coffee_cappuccino_art_1797011091207.jpg"
              alt="Freshly poured specialty cappuccino on an oak counter"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C0F0A]/85 via-[#1C0F0A]/30 to-transparent flex flex-col justify-end p-8 sm:p-10 text-[#FAF6F0]">
              <p className="text-xs font-medium tracking-wide text-[#E7D3BE] mb-2">
                Daily Register · Counter &amp; Cafe Menu
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-balance">
                Crafted espresso, poured fresh to order.
              </h1>
            </div>
          </div>

          {/* Login Form Column */}
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <p className="text-xs font-medium text-[#7A5C48] dark:text-[#C5AE9B] mb-2">
                Staff &amp; Guest Counter Sign In
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight mb-2">
                Welcome back
              </h2>
              <p className="text-sm text-[#6E5647] dark:text-[#C5AE9B] mb-8">
                Sign in to open the menu register and manage customer orders.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="username"
                    className="block text-sm font-medium text-[#3D2418] dark:text-[#EADFD4] mb-1.5"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8C6D5A] dark:text-[#B49A86] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Enter username (e.g. admin)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF6F0] dark:bg-[#17100C] border border-[#DDD0C0] dark:border-[#423228] text-sm text-[#2C1810] dark:text-[#F7EFE6] placeholder:text-[#9D8372] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17] focus:border-[#7C3F17] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-[#3D2418] dark:text-[#EADFD4] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8C6D5A] dark:text-[#B49A86] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Enter password (e.g. 1234)"
                      className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#FAF6F0] dark:bg-[#17100C] border border-[#DDD0C0] dark:border-[#423228] text-sm text-[#2C1810] dark:text-[#F7EFE6] placeholder:text-[#9D8372] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17] focus:border-[#7C3F17] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#7A5C48] dark:text-[#C5AE9B] hover:text-[#2C1810] dark:hover:text-[#F7EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl px-4 py-3 text-sm bg-[#FDF1EE] dark:bg-[#3A1E18] border border-[#E5B8AF] dark:border-[#70362C] text-[#8E2A1B] dark:text-[#F5B4A8]"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#6F3814] hover:bg-[#5A2C0F] dark:bg-[#C67A3E] dark:hover:bg-[#B56B31] text-[#FFFDF9] dark:text-[#16100C] font-semibold text-sm shadow-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F3814]"
                >
                  Sign In to Register
                </button>
              </form>

              {/* Quick-fill demo credentials */}
              <div className="mt-8 pt-6 border-t border-[#EAE0D4] dark:border-[#3A2B22]">
                <p className="text-xs text-[#7A5C48] dark:text-[#B49A86] mb-3">
                  Quick demo access (matches standard WinForms login):
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {DEMO_ACCOUNTS.map((acc) => (
                    <button
                      key={acc.username}
                      type="button"
                      onClick={() => fillDemoCredentials(acc.username, acc.password)}
                      className="px-3.5 py-2 rounded-lg text-xs font-medium bg-[#F3ECE2] dark:bg-[#2C2018] hover:bg-[#E8DEC9] dark:hover:bg-[#382920] text-[#3D2418] dark:text-[#EADFD4] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
                    >
                      {acc.role}: {acc.username} / {acc.password}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
