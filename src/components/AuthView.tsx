import React, { useState, useRef, useEffect } from 'react';
import { Mail, Key, Eye, EyeOff, User, ChevronDown, Check } from 'lucide-react';
import { AtlasMascotBig } from './AtlasLogo';
import { UserRole } from '../types';
import { SHEET_USERS } from '../data/mockData';
import authGradientImg from '../assets/auth-gradient.png';

interface AuthViewProps {
  onLoginSuccess: (user: {
    name: string;
    email: string;
    role: string;
    avatar?: string;
    assignedSdrs?: string[];
  }) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole | null>(null);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const roleDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(e.target as Node)) {
        setIsRoleDropdownOpen(false);
      }
    };
    if (isRoleDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isRoleDropdownOpen]);

  const roleOptions: { key: UserRole; label: string }[] = [
    { key: 'SM', label: 'Sales Manager (SM)' },
    { key: 'Coordinator', label: 'Coordinator' },
    { key: 'SDR', label: 'Sales Development Representative (SDR)' },
    { key: 'FO', label: 'Field Ops (FO)' },
  ];

  const handleToggleMode = (newMode: 'signin' | 'signup') => {
    setMode(newMode);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password;

    try {
      if (mode === 'signin') {
        let loggedInUser: any = null;

        // 1. Try server backend API first
        try {
          const res = await fetch('/api/auth/signin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: cleanEmail, password: cleanPass }),
          });

          if (res.ok) {
            const data = await res.json();
            loggedInUser = data.user;
          } else {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || 'Email atau password salah. Silakan coba lagi.');
          }
        } catch (apiErr: any) {
          // If server explicitly rejected password/email, respect that error
          if (
            apiErr.message.includes('Password salah') ||
            apiErr.message.includes('Email tidak ditemukan')
          ) {
            throw apiErr;
          }

          // Fallback to local SHEET_USERS if server is restarting or unreachable
          const found = SHEET_USERS.find(
            (u) => (u.email || '').toLowerCase() === cleanEmail
          );

          if (!found) {
            throw new Error('Email tidak ditemukan. Silakan periksa kembali atau daftar baru.');
          }
          if (found.password !== cleanPass) {
            throw new Error('Password salah. Silakan coba lagi.');
          }

          loggedInUser = {
            id: found.id,
            fullName: found.fullName,
            email: found.email,
            role: found.role,
            avatar: found.avatar || '',
            assignedSdrs: found.assignedSdrs || [],
          };
        }

        if (loggedInUser) {
          const userPayload = {
            name: loggedInUser.fullName,
            email: loggedInUser.email,
            role: loggedInUser.role,
            avatar: loggedInUser.avatar || '',
            assignedSdrs: loggedInUser.assignedSdrs || [],
          };
          localStorage.setItem('atlas_crm_auth_user', JSON.stringify(userPayload));
          onLoginSuccess(userPayload);
        }
      } else {
        // Sign Up
        if (!role) {
          setError('Silakan pilih role Anda terlebih dahulu.');
          setIsSubmitting(false);
          return;
        }

        const selectedRoleLabel =
          roleOptions.find((r) => r.key === role)?.label || 'Sales Development Representative (SDR)';

        let registeredUser: any = null;

        try {
          const res = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fullName: fullName.trim(),
              email: cleanEmail,
              password: cleanPass,
              role: selectedRoleLabel,
            }),
          });

          if (res.ok) {
            const data = await res.json();
            registeredUser = data.user;
          } else {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || 'Sign Up gagal. Silakan coba lagi.');
          }
        } catch (apiErr: any) {
          if (apiErr.message.includes('Email sudah terdaftar')) {
            throw apiErr;
          }
          const exists = SHEET_USERS.find(
            (u) => (u.email || '').toLowerCase() === cleanEmail
          );
          if (exists) {
            throw new Error('Email sudah terdaftar. Silakan gunakan email lain atau Sign In.');
          }
          registeredUser = {
            id: `usr-${Date.now()}`,
            fullName: fullName.trim(),
            email: cleanEmail,
            role: selectedRoleLabel,
            avatar: '',
            assignedSdrs: [],
          };
        }

        if (registeredUser) {
          const userPayload = {
            name: registeredUser.fullName,
            email: registeredUser.email,
            role: registeredUser.role,
            avatar: registeredUser.avatar || '',
            assignedSdrs: registeredUser.assignedSdrs || [],
          };
          localStorage.setItem('atlas_crm_auth_user', JSON.stringify(userPayload));
          onLoginSuccess(userPayload);
        }
      }
    } catch (err: any) {
      let msg = err.message || 'Terjadi kesalahan sistem.';
      if (msg.toLowerCase().includes('failed to fetch')) {
        msg = 'Koneksi ke server terputus. Silakan coba kembali.';
      }
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-[#fcfaee] font-sora">
      {/* LEFT: Gradient Artwork matching Figma 157:9247 / 157:9269 */}
      <div className="relative md:w-[240px] lg:w-[340px] xl:flex-1 min-h-[160px] md:min-h-screen overflow-hidden bg-[#fa530f] shrink-0">
        <img
          src={authGradientImg}
          alt="Atlas Capture Artwork"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </div>

      {/* RIGHT: Authentication Form matching Figma 157:9248 (Sign In) & 157:9270 (Sign Up) */}
      <div
        className={`flex-1 min-h-screen ${
          mode === 'signin' ? 'bg-[#fffcf5]' : 'bg-[#fcfaee]'
        } flex flex-col justify-center items-center p-6 sm:p-10 xl:p-16 shadow-xl relative z-10 transition-colors duration-300`}
      >
        <div className="w-full max-w-[444px] flex flex-col items-center">
          {/* Mascot Logo: Sign In (157:9256) vs Sign Up (157:9271 with rounded 41px background) */}
          <div className="mb-6">
            {mode === 'signin' ? (
              <AtlasMascotBig size={210} />
            ) : (
              <AtlasMascotBig roundedBg={true} />
            )}
          </div>

          {/* Title: Figma 157:9252 / 157:9280 */}
          <h1 className="text-[36px] sm:text-[40px] font-bold text-[#2f173f] text-center tracking-[-1.2px] leading-[0.9] [font-feature-settings:'lnum'_1,'pnum'_1]">
            CRM Tangerang Portal!
          </h1>

          {/* Subtitle: Figma 157:9253 / 157:9281 */}
          <p className="text-[#2f173f] opacity-60 text-[18px] sm:text-[20.49px] font-normal text-center mt-4 mb-8 leading-[1.3] tracking-[-0.2px] max-w-[385px]">
            {mode === 'signin'
              ? 'Sign In to access your operational workspace.'
              : 'Register for CRM Tangerang Access'}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            {/* Full Name (Sign Up only - Figma 157:9299: 444px x 68px, rounded 24px) */}
            {mode === 'signup' && (
              <div className="relative w-full h-[68px] bg-white border border-[#bfb6ba] hover:border-[#904bbb] focus-within:border-[#2f173f] focus-within:ring-2 focus-within:ring-[#2f173f]/15 rounded-[24px] px-[24px] flex items-center gap-3 transition-all">
                <User className="size-[24px] text-[#2f173f] shrink-0" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Type your full name here"
                  className="w-full text-[18px] sm:text-[20px] font-normal text-[#2f173f] placeholder-[#2f173f]/60 bg-transparent focus:outline-none"
                />
              </div>
            )}

            {/* Email (Figma 157:9263 / 157:9282: 444px x 68px, rounded 24px) */}
            <div className="relative w-full h-[68px] bg-white border border-[#bfb6ba] hover:border-[#904bbb] focus-within:border-[#2f173f] focus-within:ring-2 focus-within:ring-[#2f173f]/15 rounded-[24px] px-[24px] flex items-center gap-3 transition-all">
              <Mail className="size-[24px] text-[#2f173f] shrink-0" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full text-[18px] sm:text-[20px] font-normal text-[#2f173f] placeholder-[#2f173f]/60 bg-transparent focus:outline-none"
              />
            </div>

            {/* Password (Figma 157:9264 / 157:9286: 444px x 68px, rounded 24px) */}
            <div className="relative w-full h-[68px] bg-white border border-[#bfb6ba] hover:border-[#904bbb] focus-within:border-[#2f173f] focus-within:ring-2 focus-within:ring-[#2f173f]/15 rounded-[24px] px-[24px] flex items-center gap-3 transition-all">
              <Key className="size-[24px] text-[#2f173f] shrink-0" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Type your password here"
                className="w-full text-[18px] sm:text-[20px] font-normal text-[#2f173f] placeholder-[#2f173f]/60 bg-transparent focus:outline-none pr-2"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#2f173f] hover:opacity-80 p-1 cursor-pointer transition-opacity shrink-0"
              >
                {showPassword ? <EyeOff className="size-[24px]" /> : <Eye className="size-[24px]" />}
              </button>
            </div>

            {/* Role picker (Sign Up only - Figma 157:9295: 444px x 68px, rounded 24px) */}
            {mode === 'signup' && (
              <div className="relative w-full" ref={roleDropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                  className="w-full h-[68px] bg-white border border-[#bfb6ba] hover:border-[#904bbb] focus:border-[#2f173f] rounded-[24px] px-[24px] text-[18px] sm:text-[20px] font-normal text-[#2f173f] flex items-center justify-between text-left focus:outline-none cursor-pointer transition-all"
                >
                  <span className={role ? 'text-[#2f173f]' : 'text-[#2f173f]/60'}>
                    {role ? roleOptions.find((r) => r.key === role)?.label : 'Pick your role!'}
                  </span>
                  <ChevronDown
                    className={`size-[24px] text-[#2f173f] transition-transform duration-200 shrink-0 ${
                      isRoleDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isRoleDropdownOpen && (
                  <div className="absolute left-0 right-0 top-[76px] z-30 bg-white border border-[#e5e7eb] rounded-[18px] shadow-xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
                    {roleOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          setRole(opt.key);
                          setIsRoleDropdownOpen(false);
                        }}
                        className={`w-full px-5 py-3 text-left text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                          role === opt.key ? 'bg-[#f7f1ff] text-[#904bbb]' : 'text-[#2f173f] hover:bg-[#faf5fc]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {role === opt.key && <Check className="size-4 text-[#904bbb]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="w-full bg-[#fdeded] border border-[#f5c2c7] text-[#842029] text-[15px] font-medium px-5 py-3 rounded-[18px] text-center">
                {error}
              </div>
            )}

            {/* Submit Button:
                Sign In: Figma 157:9249 (444.17px x 65.09px, rounded 65px, bg #fa530f, text "Sign In" 24px bold #fcfaee)
                Sign Up: Figma 157:9291 (444.17px x 65.09px, rounded 65px, bg #904bbb, text "Sign Up" 24px bold #fcfaee)
            */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full h-[65.09px] rounded-[65.09px] font-bold text-[24.1px] text-[#fcfaee] font-sora mt-3 shadow-sm hover:opacity-95 hover:shadow-md active:scale-[0.99] transition-all flex items-center justify-center cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed ${
                mode === 'signin' ? 'bg-[#fa530f] hover:bg-[#e04508]' : 'bg-[#904bbb] hover:bg-[#7b3aa5]'
              }`}
            >
              {isSubmitting
                ? mode === 'signin'
                  ? 'Signing In...'
                  : 'Signing Up...'
                : mode === 'signin'
                ? 'Sign In'
                : 'Sign Up'}
            </button>

            {/* Toggle Mode Link:
                Sign In: Figma 157:9251 (Text "Sign Up", 16px ExtraBold, color #904bbb)
                Sign Up: Figma 157:9294 (Text "Sign In", 16px ExtraBold, color #fa530f)
            */}
            <div className="mt-3 text-center">
              {mode === 'signin' ? (
                <button
                  type="button"
                  onClick={() => handleToggleMode('signup')}
                  className="font-extrabold text-[16px] text-[#904bbb] hover:underline cursor-pointer transition-colors"
                >
                  Sign Up
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleToggleMode('signin')}
                  className="font-extrabold text-[16px] text-[#fa530f] hover:underline cursor-pointer transition-colors"
                >
                  Sign In
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
