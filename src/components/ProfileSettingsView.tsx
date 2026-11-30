import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileSettingsViewProps {
  user: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onCancel: () => void;
}

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  user,
  onUpdateProfile,
  onCancel,
}) => {
  const [profile, setProfile] = useState<UserProfile>(user);
  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: '',
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [notification, setNotification] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(profile);
    setNotification('Profile details updated successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <form onSubmit={handleSave} className="flex-1 flex flex-col gap-[24px] pt-[24px] pb-[32px] min-w-0 font-sora">
      {/* Sticky Page Header */}
      <div className="sticky top-0 z-30 bg-[#fcfaee] pt-[16px] md:pt-[24px] pb-[16px] -mt-[16px] md:-mt-[24px] flex flex-col gap-[10px] w-full">
        <h1 className="text-[36px] font-bold text-[#2f173f] tracking-[-1.08px] leading-[1.15]">
          Profile Settings
        </h1>
        <p className="text-[14px] font-normal text-[#82718c] leading-[1.5]">
          Keep your profile and account details up to date.
        </p>
      </div>

      {notification && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-medium">
          <CheckCircle className="size-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* SECTION 1: Your profile */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Your profile</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Your identity in the Atlas Capture workspace.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[20px]">
          {/* User identity */}
          <div className="flex items-center gap-[14px] w-full">
            <div className="bg-[#2f173f] rounded-[99px] size-[52px] flex items-center justify-center shrink-0 text-white overflow-hidden shadow-sm">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.fullName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <svg viewBox="0 0 24 24" className="size-[31px]" fill="none" stroke="currentColor">
                  <path
                    d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="7" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div className="flex flex-col gap-[5px] leading-[1.5]">
              <p className="text-[14px] font-semibold text-[#2f173f]">
                {profile.fullName}
              </p>
              <p className="text-[10px] font-normal text-[#82718c]">
                {profile.role}
              </p>
            </div>
          </div>

          {/* Assigned SDRs (if any) */}
          {profile.assignedSdrs && profile.assignedSdrs.length > 0 && (
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                Assigned SDRs ({profile.assignedSdrs.length})
              </label>
              <div className="flex flex-wrap gap-1.5">
                {profile.assignedSdrs.map((sdr) => (
                  <span
                    key={sdr}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2f173f]/5 text-[#2f173f] border border-[#2f173f]/10"
                  >
                    {sdr}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Full Name */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
              Full Name *
            </label>
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
              className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] transition-all"
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: Contact information */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Contact information</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Manage the contact details for your account.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[20px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* Email */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                Email *
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] transition-all"
              />
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                Phone Number *
              </label>
              <div className="flex items-center bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] focus-within:border-[#2f173f] focus-within:ring-1 focus-within:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] transition-all">
                <span className="text-[12px] font-semibold text-[#82718c] pr-2 select-none border-r border-[#d9cfd9] mr-2">+62</span>
                <input
                  type="text"
                  value={profile.phone.replace('+62', '').trim()}
                  onChange={(e) => setProfile({ ...profile, phone: `+62 ${e.target.value}` })}
                  placeholder="Enter phone number"
                  className="w-full text-[12px] text-[#2f173f] placeholder-[#9a8d9f] bg-transparent focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Password */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Password</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Update your password below.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[16px]">
          {/* Current Password */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
              Current Password *
            </label>
            <div className="relative">
              <input
                type={showCurrent ? 'text' : 'password'}
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                placeholder="Enter current password"
                className="w-full bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] pr-[36px] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#82718c] hover:text-[#2f173f] cursor-pointer"
              >
                {showCurrent ? <EyeOff className="size-[16px]" /> : <Eye className="size-[16px]" />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
              New Password *
            </label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                value={passwords.newPass}
                onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
                placeholder="Enter new password"
                className="w-full bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] pr-[36px] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#82718c] hover:text-[#2f173f] cursor-pointer"
              >
                {showNew ? <EyeOff className="size-[16px]" /> : <Eye className="size-[16px]" />}
              </button>
            </div>
            <p className="text-[11px] font-normal text-[#82718c] leading-[1.5]">
              Use at least 8 characters, including a number and a symbol.
            </p>
          </div>

          {/* Confirm New Password */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
              Confirm New Password *
            </label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                placeholder="Re-enter new password"
                className="w-full bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] pr-[36px] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#82718c] hover:text-[#2f173f] cursor-pointer"
              >
                {showConfirm ? <EyeOff className="size-[16px]" /> : <Eye className="size-[16px]" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Review and save actions */}
      <div className="flex gap-[12px] items-center justify-end w-full pt-[8px]">
        <button
          type="button"
          onClick={onCancel}
          className="bg-[#fcfaee] border border-[#d9cfd9] hover:bg-[#eae1cd] hover:border-[#bfb6ba] active:scale-[0.98] transition-all h-[48px] px-[24px] min-w-[120px] rounded-[99px] text-[13px] font-semibold text-[#2f173f] cursor-pointer select-none"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-[#2f173f] border border-[#2f173f] hover:bg-[#432359] hover:border-[#432359] active:scale-[0.98] transition-all h-[48px] px-[24px] min-w-[120px] rounded-[99px] text-[13px] font-semibold text-[#fcfaee] cursor-pointer select-none shadow-sm"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
};
