import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { AllBusinessesView } from './components/AllBusinessesView';
import { SdrDirectoryView } from './components/SdrDirectoryView';
import { AddBusinessView } from './components/AddBusinessView';
import { ProfileSettingsView } from './components/ProfileSettingsView';
import { AuthView } from './components/AuthView';
import { BusinessDetailModal } from './components/BusinessDetailModal';
import { AgreementDraftModal } from './components/AgreementDraftModal';
import { CheckCircle } from 'lucide-react';
import { Business, NavItem, UserProfile } from './types';
import { INITIAL_SDRS, CURRENT_USER } from './data/mockData';
import { generateAndDownloadAgreement } from './utils/agreementGenerator';
import {
  loadStoredBusinesses,
  persistBusinesses,
  computeSdrStats,
  appendBusinessToGoogleSheet,
  deleteBusinessFromGoogleSheet,
  syncWithGoogleSheets,
  GOOGLE_DRIVE_FOLDER_URL,
} from './services/sheetService';

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('atlas_crm_auth_user');
      return !!stored;
    } catch {
      return false;
    }
  });
  const [currentNav, setCurrentNav] = useState<NavItem>('all-businesses');
  const [businesses, setBusinesses] = useState<Business[]>(() => loadStoredBusinesses());
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    try {
      const stored = localStorage.getItem('atlas_crm_auth_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...CURRENT_USER,
          fullName: parsed.name || parsed.fullName || CURRENT_USER.fullName,
          email: parsed.email || CURRENT_USER.email,
          role: parsed.role || CURRENT_USER.role,
          avatar: parsed.avatar || '',
          assignedSdrs: parsed.assignedSdrs || [],
        };
      }
    } catch {}
    return CURRENT_USER;
  });
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);
  const [viewingBusiness, setViewingBusiness] = useState<Business | null>(null);
  const [draftAgreementBusiness, setDraftAgreementBusiness] = useState<Business | null>(null);
  const [agreementToast, setAgreementToast] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('Baru saja');

  // Dynamically compute live SDR statistics directly from all businesses
  const dynamicSdrs = useMemo(() => {
    return computeSdrStats(INITIAL_SDRS, businesses);
  }, [businesses]);

  // Two-way synchronization handler with live Google Spreadsheet
  const handleSyncWithSheets = async (showNotification = false) => {
    setIsSyncing(true);
    try {
      const result = await syncWithGoogleSheets(businesses);
      if (result.success && result.businesses.length > 0) {
        setBusinesses(result.businesses);
        const timeStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        setLastSyncTime(timeStr);
        if (showNotification || result.removedCount > 0 || result.addedCount > 0) {
          setAgreementToast(result.message);
          setTimeout(() => setAgreementToast(null), 4000);
        }
      }
    } catch (err: any) {
      if (showNotification) {
        setAgreementToast(`Sync gagal: ${err?.message || err}`);
        setTimeout(() => setAgreementToast(null), 4000);
      }
    } finally {
      setIsSyncing(false);
    }
  };

  // Two-way sync: perform live sync on mount, and periodic background sync every 45s
  React.useEffect(() => {
    handleSyncWithSheets(false);
    const interval = setInterval(() => {
      handleSyncWithSheets(false);
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  // Authentication Handlers
  const handleLoginSuccess = (userData: {
    name: string;
    email: string;
    role: string;
    avatar?: string;
    assignedSdrs?: string[];
  }) => {
    const updatedUser: UserProfile = {
      ...currentUser,
      fullName: userData.name,
      email: userData.email,
      role: userData.role,
      avatar: userData.avatar || currentUser.avatar,
      assignedSdrs: userData.assignedSdrs || currentUser.assignedSdrs,
    };
    setCurrentUser(updatedUser);
    try {
      localStorage.setItem('atlas_crm_auth_user', JSON.stringify(userData));
    } catch (e) {}
    setIsAuthenticated(true);
    setCurrentNav('all-businesses');
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('atlas_crm_auth_user');
    } catch (e) {}
    setIsAuthenticated(false);
  };

  // Business CRUD Handlers with Backend & LocalStorage Persistence
  const handleSaveBusiness = async (business: Business) => {
    let businessToSave: Business = { ...business };

    // Auto-generate agreement .docx base64 for automatic upload to Google Drive
    try {
      const agrRes = await fetch('/api/agreements/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business: businessToSave }),
      });
      if (agrRes.ok) {
        const agrData = await agrRes.json();
        if (agrData.base64) {
          const currentDate = new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          });
          const isBoth =
            (businessToSave.kitType || '').toUpperCase().includes('MONO') &&
            (businessToSave.kitType || '').toUpperCase().includes('MC');

          businessToSave.agreementFile = agrData.filename;
          businessToSave.agreementBase64 = agrData.base64;
          businessToSave.agreementTitle = isBoth
            ? 'Pilot Agreement (Mono & Multicam)'
            : (businessToSave.kitType || '').toUpperCase().includes('MC')
            ? 'Pilot Agreement (Multicam)'
            : 'Pilot Agreement (Mono)';
          businessToSave.agreementDate = currentDate;
          businessToSave.agreementTerm = '1 Month';
          businessToSave.agreementSavedToDrive = true;
          businessToSave.agreementDriveUrl = 'https://drive.google.com/drive/folders/1vwC0luMGOj7jmWkZl1VzCs0yccRKDqyo?usp=drive_link';
          if (agrData.agreements) {
            businessToSave.agreements = agrData.agreements;
          }
        }
      }
    } catch (agrErr) {
      console.warn('Auto agreement generation error:', agrErr);
    }

    let updated: Business[];
    if (editingBusiness) {
      updated = businesses.map((b) => (b.id === businessToSave.id ? businessToSave : b));
    } else {
      updated = [businessToSave, ...businesses];
    }

    setBusinesses(updated);
    persistBusinesses(updated);
    setEditingBusiness(null);
    setCurrentNav('all-businesses');

    // Notify backend to save and append to Google Sheets in background
    try {
      await fetch('/api/businesses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(businessToSave),
      });
    } catch (e) {
      console.warn('Backend sync error:', e);
    }

    // Direct browser append to Google Sheet via Webhook (runs on client network)
    // Uploads KTP, Bukti Bank, & Agreement docx automatically to their 3 Drive folders
    try {
      await appendBusinessToGoogleSheet(businessToSave);
    } catch (e) {
      console.warn('Direct browser sheet append error:', e);
    }

    setAgreementToast(
      editingBusiness
        ? `Perubahan data “${businessToSave.name}” berhasil disimpan!`
        : `Bisnis “${businessToSave.name}” berhasil disimpan! KTP, Rekening & Agreement otomatis terupload ke Drive.`
    );
    setTimeout(() => setAgreementToast(null), 5000);
  };

  const handleEditBusiness = (business: Business) => {
    setEditingBusiness(business);
    setCurrentNav('add-business');
  };

  const handleDeleteBusiness = async (id: string) => {
    const target = businesses.find((b) => b.id === id);
    const updated = businesses.filter((b) => b.id !== id);
    setBusinesses(updated);
    persistBusinesses(updated);

    if (target) {
      setAgreementToast(`Menghapus “${target.name}” dari CRM dan Google Spreadsheet...`);
      try {
        const res = await deleteBusinessFromGoogleSheet(target);
        setAgreementToast(res.message);
      } catch (e) {
        setAgreementToast(`Bisnis “${target.name}” berhasil dihapus dari CRM.`);
      }
      setTimeout(() => setAgreementToast(null), 4000);
    }
  };

  const handleSaveToDrive = async (business: Business) => {
    const filename = await generateAndDownloadAgreement(business);
    const currentDate = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const isBoth =
      (business.kitType || '').toUpperCase().includes('MONO') &&
      (business.kitType || '').toUpperCase().includes('MC');

    const updated = businesses.map((b) =>
      b.id === business.id
        ? {
            ...b,
            agreementFile: filename,
            agreementTitle: isBoth
              ? 'Pilot Agreement (Mono & Multicam)'
              : (business.kitType || '').toUpperCase().includes('MC')
              ? 'Pilot Agreement (Multicam)'
              : 'Pilot Agreement (Mono)',
            agreementDate: currentDate,
            agreementTerm: '1 Month',
            agreementSavedToDrive: true,
            agreementDriveUrl: GOOGLE_DRIVE_FOLDER_URL,
          }
        : b
    );

    setBusinesses(updated);
    persistBusinesses(updated);

    setAgreementToast(
      isBoth
        ? `2 Draft agreements (Mono & Multicam) for ${business.name} saved! (${filename})`
        : `Draft agreement for ${business.name} saved! (${filename})`
    );
    setTimeout(() => setAgreementToast(null), 5000);
  };

  // If logged out, render the Sign In / Sign Up screen
  if (!isAuthenticated) {
    return <AuthView onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#fcfaee] text-[#2f173f] font-sora">
      <div className="w-full max-w-[499px] md:max-w-[1520px] mx-auto px-4 py-3 sm:px-6 md:p-[24px] xl:p-[32px] flex flex-col md:flex-row gap-3 sm:gap-4 md:gap-[24px] xl:gap-[32px] items-start">
        {/* Floating Side Island / Mobile Dynamic Island */}
        <Sidebar
          currentNav={currentNav}
          onNavigate={(item) => {
            if (item !== 'add-business') setEditingBusiness(null);
            setCurrentNav(item);
          }}
          onLogout={handleLogout}
        />

        {/* Main Workspace Area */}
        <main className="flex-1 w-full min-w-0">
          {currentNav === 'all-businesses' && (
            <AllBusinessesView
              businesses={businesses}
              onAddBusiness={() => {
                setEditingBusiness(null);
                setCurrentNav('add-business');
              }}
              onEditBusiness={handleEditBusiness}
              onDeleteBusiness={handleDeleteBusiness}
              onViewBusiness={(b) => setViewingBusiness(b)}
              onOpenAgreementDraft={(b) => setDraftAgreementBusiness(b)}
              onSyncSheets={() => handleSyncWithSheets(true)}
              isSyncing={isSyncing}
              lastSyncTime={lastSyncTime}
            />
          )}

          {currentNav === 'sdr-directory' && (
            <SdrDirectoryView
              sdrs={dynamicSdrs}
              onSelectSdr={(sdr) => {
                setCurrentNav('all-businesses');
              }}
            />
          )}

          {currentNav === 'add-business' && (
            <AddBusinessView
              sdrs={dynamicSdrs}
              businesses={businesses}
              initialData={editingBusiness}
              onSave={handleSaveBusiness}
              onCancel={() => {
                setEditingBusiness(null);
                setCurrentNav('all-businesses');
              }}
              onViewExistingBusiness={(biz) => setViewingBusiness(biz)}
            />
          )}

          {currentNav === 'profile-settings' && (
            <ProfileSettingsView
              user={currentUser}
              onUpdateProfile={(updated) => {
                setCurrentUser(updated);
                try {
                  localStorage.setItem(
                    'atlas_crm_auth_user',
                    JSON.stringify({
                      name: updated.fullName,
                      email: updated.email,
                      role: updated.role,
                    })
                  );
                } catch (e) {}
              }}
              onCancel={() => setCurrentNav('all-businesses')}
            />
          )}
        </main>
      </div>

      {/* Detail Modal */}
      <BusinessDetailModal
        business={viewingBusiness}
        onClose={() => setViewingBusiness(null)}
        onEdit={(b) => handleEditBusiness(b)}
      />

      {/* Draft Agreement Modal (Popup with preview and 1 'Save to Drive' button) */}
      <AgreementDraftModal
        business={draftAgreementBusiness}
        onClose={() => setDraftAgreementBusiness(null)}
        onSaveToDrive={handleSaveToDrive}
      />

      {/* Toast Notification */}
      {agreementToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2f173f] text-[#fcfaee] px-4 py-3 rounded-2xl shadow-xl border border-[#904bbb]/30 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300 max-w-md">
          <CheckCircle className="size-5 text-emerald-400 shrink-0" />
          <div className="flex items-center gap-2 text-xs flex-wrap">
            <span className="font-semibold">{agreementToast}</span>
            {agreementToast.toLowerCase().includes('drive') && (
              <a
                href={GOOGLE_DRIVE_FOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#fcfaee] underline hover:text-[#904bbb] font-bold inline-flex items-center gap-0.5"
              >
                Buka Drive ↗
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
