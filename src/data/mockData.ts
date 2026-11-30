import { Business, SDR, UserProfile } from '../types';
import { SPREADSHEET_BUSINESSES } from './sheetsData';

export const INITIAL_SDRS: SDR[] = [
  { id: '1', name: 'Ariel Atila', role: 'Sales Developer Representative', totalBusinesses: 55, runningBusinesses: 38 },
  { id: '2', name: 'Aziizu Billy Guntara', role: 'Sales Developer Representative', totalBusinesses: 43, runningBusinesses: 33 },
  { id: '3', name: 'Muhammad Riski Hendra Dermawan', role: 'Sales Developer Representative', totalBusinesses: 110, runningBusinesses: 18 },
  { id: '4', name: 'Irwan Bakri', role: 'Sales Developer Representative', totalBusinesses: 48, runningBusinesses: 40 },
  { id: '5', name: 'Markus Lintang', role: 'Sales Developer Representative', totalBusinesses: 38, runningBusinesses: 38 },
  { id: '6', name: 'Riki Ramadhan', role: 'Sales Developer Representative', totalBusinesses: 50, runningBusinesses: 36 },
  { id: '7', name: 'Muhamad Reksi Setiawan', role: 'Sales Developer Representative', totalBusinesses: 26, runningBusinesses: 17 },
  { id: '8', name: 'Sefti Arani', role: 'Sales Developer Representative', totalBusinesses: 61, runningBusinesses: 45 },
  { id: '9', name: 'Wahyu Ari Wibowo', role: 'Sales Developer Representative', totalBusinesses: 0, runningBusinesses: 0 },
];

export const INITIAL_BUSINESSES: Business[] = SPREADSHEET_BUSINESSES;

export const CURRENT_USER: UserProfile = {
  fullName: 'Ariel Atila',
  role: 'Sales Developer Representative',
  email: 'ariel.atila@example.com',
  phone: '+62 812 3456 7890'
};

export const BANK_LIST = [
  'BCA (Bank Central Asia)',
  'Bank Mandiri',
  'BNI (Bank Negara Indonesia)',
  'BRI (Bank Rakyat Indonesia)',
  'CIMB Niaga',
  'Bank Permata',
  'Bank Danamon',
  'BSI (Bank Syariah Indonesia)',
  'OCBC NISP',
  'Panin Bank'
];

export const SHEET_USERS = [
  {
    "id": "usr-1",
    "fullName": "Sarahel Amara",
    "email": "sarahelamarazen30@gmail.com",
    "password": "atlascrm",
    "role": "Field Ops (FO)",
    "rawRole": "Field Ops",
    "avatar": "",
    "assignedSdrs": [
      "Markus"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-2",
    "fullName": "Tasya Salsi",
    "email": "salsinatasya@gmail.com",
    "password": "atlascrmjir",
    "role": "Coordinator",
    "rawRole": "Coordinator",
    "avatar": "https://lh3.googleusercontent.com/d/1wG2Gs8m5DkOxf2B02Bz4QUAfYI-WvtY0",
    "assignedSdrs": [
      "Billy",
      "Ariel",
      "Aldy",
      "Hendra",
      "Riki",
      "Sefti",
      "Wahyu",
      "Reksa",
      "Irwan",
      "Markus",
      "Reksi"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-3",
    "fullName": "Andi Prasetya",
    "email": "andiprasetya1212@gmail.com",
    "password": "qwerty123",
    "role": "Coordinator",
    "rawRole": "Coordinator",
    "avatar": "",
    "assignedSdrs": [
      "Riki",
      "Aldy",
      "Hendra",
      "Sefti",
      "Wahyu",
      "Reksa",
      "Irwan",
      "Ariel",
      "Billy",
      "Markus",
      "Reksi"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-4",
    "fullName": "Markus Lintang",
    "email": "kazukiro18@gmail.com",
    "password": "K4zukir0o",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [
      "Markus"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-5",
    "fullName": "Kebot",
    "email": "reksisetiawankun@gmail.com",
    "password": "Hantuseram123",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [
      "Reksi"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-6",
    "fullName": "David Yudhoyono",
    "email": "davidyudhoyono@atlascapture.io",
    "password": "Skeptical101!",
    "role": "Sales Manager (SM)",
    "rawRole": "Sales Manager",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-7",
    "fullName": "Warih Dwi Cahyo",
    "email": "wassreh@gmail.com",
    "password": "kontol123",
    "role": "Coordinator",
    "rawRole": "Coordinator",
    "avatar": "",
    "assignedSdrs": [
      "Hendra",
      "Aldy",
      "Ariel",
      "Irwan",
      "Reksa",
      "Wahyu",
      "Sefti",
      "Riki",
      "Reksi",
      "Markus",
      "Billy"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-8",
    "fullName": "Mochammad Rafly Assera",
    "email": "raflyassera23@gmail.com",
    "password": "snakejr09912",
    "role": "Field Ops (FO)",
    "rawRole": "Field Ops",
    "avatar": "",
    "assignedSdrs": [
      "Sefti",
      "Ariel"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-9",
    "fullName": "Grace Abigail Sitompul",
    "email": "graceabigail31@gmail.com",
    "password": "Taufankontol123",
    "role": "Field Ops (FO)",
    "rawRole": "Field Ops",
    "avatar": "",
    "assignedSdrs": [
      "Ariel",
      "Sefti"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-10",
    "fullName": "Ucup Keong",
    "email": "tebemooon@gmail.com",
    "password": "AtlasKT!",
    "role": "Coordinator",
    "rawRole": "Coordinator",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-11",
    "fullName": "Canaan",
    "email": "canaancf@gmail.com",
    "password": "AtlasKT!",
    "role": "Sales Manager (SM)",
    "rawRole": "Sales Manager",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-12",
    "fullName": "Rama fuady",
    "email": "ramafuady@gmail.com",
    "password": "atlascapture99",
    "role": "Field Ops (FO)",
    "rawRole": "Field Ops",
    "avatar": "",
    "assignedSdrs": [
      "Wahyu"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-13",
    "fullName": "Reksa Eka Prasetya",
    "email": "reksaekaprasetya@gmail.com",
    "password": "Kodok234",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [
      "Reksa"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-14",
    "fullName": "Galang Pebrianto",
    "email": "galangfebrian92@gmail.com",
    "password": "Qwerty1997",
    "role": "Field Ops (FO)",
    "rawRole": "Field Ops",
    "avatar": "",
    "assignedSdrs": [
      "Aldy",
      "Wahyu",
      "Reksi",
      "Riki",
      "Irwan",
      "Billy",
      "Ariel",
      "Hendra",
      "Reksa",
      "Markus",
      "Sefti"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-15",
    "fullName": "Stefanus Agung Abadi",
    "email": "nfdgtr@gmail.com",
    "password": "7321126nico010070444vi",
    "role": "Field Ops (FO)",
    "rawRole": "Field Ops",
    "avatar": "",
    "assignedSdrs": [
      "Irwan"
    ],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-16",
    "fullName": "Billy Guntara",
    "email": "aziizubilly@gmail.com",
    "password": "babibubebo17",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-17",
    "fullName": "Aldy Reynaldy",
    "email": "mr.aldynaldyofficial@gmail.com",
    "password": "4ldyrenaldy",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-18",
    "fullName": "ariel atilla",
    "email": "ariel.atilla07@gmail.com",
    "password": "ArielAtilla07",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-19",
    "fullName": "sefti arani",
    "email": "seftiarani9@gmail.com",
    "password": "seftiaaaa11",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-20",
    "fullName": "Irwan Bakri",
    "email": "irwanbaki06@gmail.com",
    "password": "Indonesia01",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-21",
    "fullName": "sefti arani",
    "email": "seftiarani06@gmail.com",
    "password": "seftiaaaaa11",
    "role": "Sales Development Representative (SDR)",
    "rawRole": "SDR",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-22",
    "fullName": "Cannan Fernandez",
    "email": "cannan@atlascapture.io",
    "password": "kontol1",
    "role": "Sales Manager (SM)",
    "rawRole": "Sales Manager",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-23",
    "fullName": "Test",
    "email": "tititanyingg22@gmail.com",
    "password": "anjing!",
    "role": "Coordinator",
    "rawRole": "Coordinator",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-24",
    "fullName": "Muhammad Julio Pangestu",
    "email": "juljullll17@gmail.con",
    "password": "asuanjing123",
    "role": "Coordinator",
    "rawRole": "Coordinator",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  },
  {
    "id": "usr-25",
    "fullName": "M Julio Pangestu",
    "email": "juljullll17@gmail.com",
    "password": "asuanjing123",
    "role": "Field Ops (FO)",
    "rawRole": "Field Ops",
    "avatar": "",
    "assignedSdrs": [],
    "createdAt": "2026-11-20T00:00:00.000Z"
  }
];
