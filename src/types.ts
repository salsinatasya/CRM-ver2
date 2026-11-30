export type NavItem = 'sdr-directory' | 'all-businesses' | 'profile-settings' | 'add-business';

export type UserRole = 'SM' | 'Coordinator' | 'SDR' | 'FO';

export interface Business {
  id: string;
  name: string;
  title?: string;
  sdr: string;
  submissionDate: string;
  hours: number;
  kitType: string;
  kitQuantity?: number;
  rate: string;
  city: string;
  postalCode?: string;
  fullAddress?: string;
  email?: string;
  phone?: string;
  bankName?: string;
  accountHolder?: string;
  accountNumber?: string;
  accountType?: string;
  idType?: 'KTP' | 'Driver License' | 'Passport';
  idNumber?: string;
  idCardLink?: string;
  idCardFileName?: string;
  idCardPreviewUrl?: string;
  idCardBase64?: string;
  bankProofFileName?: string;
  bankProofPreviewUrl?: string;
  bankProofBase64?: string;
  bankProofLink?: string;
  npwp?: string;
  agreementFile?: string;
  agreementBase64?: string;
  agreements?: { type: string; filename: string; base64: string }[];
  agreementTitle?: string;
  agreementDate?: string;
  agreementTerm?: string;
  agreementSavedToDrive?: boolean;
  agreementDriveUrl?: string;
  status?: 'running' | 'stopped';
}

export interface SDR {
  id: string;
  name: string;
  role: string;
  totalBusinesses: number;
  runningBusinesses: number;
  avatarColor?: string;
}

export interface UserProfile {
  fullName: string;
  role: string;
  email: string;
  phone: string;
  avatar?: string;
  assignedSdrs?: string[];
}
