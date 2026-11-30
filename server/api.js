import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  appendToGoogleSheet,
  deleteBusinessFromGoogleSheet,
  syncBusinessesWithGoogleSheets,
  SPREADSHEET_ID,
  USERS_SPREADSHEET_ID,
  USERS_SPREADSHEET_URL,
  SDR_TABS,
  GOOGLE_DRIVE_FOLDER_URL,
} from './sheetsService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const BUSINESSES_FILE = path.join(DATA_DIR, 'businesses.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

function readUsers() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const data = fs.readFileSync(USERS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading users.json:', err);
  }
  return [];
}

function writeUsers(users) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing users.json:', err);
    return false;
  }
}

function readBusinesses() {
  try {
    if (fs.existsSync(BUSINESSES_FILE)) {
      const data = fs.readFileSync(BUSINESSES_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading businesses.json:', err);
  }
  return [];
}

function writeBusinesses(businesses) {
  try {
    fs.writeFileSync(BUSINESSES_FILE, JSON.stringify(businesses, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing businesses.json:', err);
    return false;
  }
}

/**
 * Helper to parse JSON body from Node.js incoming request
 */
function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      // Protection against massive payload (max 20MB for images)
      if (body.length > 20 * 1024 * 1024) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        resolve(body);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.end(JSON.stringify(data));
}

/**
 * Main API request router
 */
export async function handleApiRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method.toUpperCase();

  // Handle CORS Preflight
  if (method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.end();
    return true;
  }

  // Serve uploaded files under /uploads/
  if (pathname.startsWith('/uploads/') && method === 'GET') {
    const filename = path.basename(pathname);
    const filePath = path.join(UPLOADS_DIR, filename);
    if (fs.existsSync(filePath)) {
      const ext = path.extname(filename).toLowerCase();
      const mimeTypes = {
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.webp': 'image/webp',
        '.pdf': 'application/pdf',
      };
      res.statusCode = 200;
      res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
      fs.createReadStream(filePath).pipe(res);
      return true;
    } else {
      sendJson(res, 404, { error: 'File not found' });
      return true;
    }
  }

  // All other API endpoints start with /api/
  if (!pathname.startsWith('/api/')) {
    return false;
  }

  // GET /api/health
  if (pathname === '/api/health' && method === 'GET') {
    sendJson(res, 200, {
      status: 'ok',
      service: 'Atlas Capture CRM Backend',
      spreadsheetId: SPREADSHEET_ID,
      usersSpreadsheetId: USERS_SPREADSHEET_ID,
      usersSpreadsheetUrl: USERS_SPREADSHEET_URL,
      driveFolder: GOOGLE_DRIVE_FOLDER_URL,
      timestamp: new Date().toISOString(),
    });
    return true;
  }

  // GET /api/config
  if (pathname === '/api/config' && method === 'GET') {
    let webhookUrl = '';
    try {
      const configPath = path.join(__dirname, 'config.json');
      if (fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        webhookUrl = config.webhookUrl || '';
      }
    } catch (e) {}
    sendJson(res, 200, {
      spreadsheetId: SPREADSHEET_ID,
      usersSpreadsheetId: USERS_SPREADSHEET_ID,
      usersSpreadsheetUrl: USERS_SPREADSHEET_URL,
      webhookUrl,
      driveFolderUrl: GOOGLE_DRIVE_FOLDER_URL,
    });
    return true;
  }

  // POST /api/auth/signup - Register new user and save to users.json
  if (pathname === '/api/auth/signup' && method === 'POST') {
    try {
      const body = await parseRequestBody(req);
      const { fullName, email, password, role } = body;

      if (!fullName || !fullName.trim()) {
        sendJson(res, 400, { error: 'Nama lengkap wajib diisi' });
        return true;
      }
      if (!email || !email.trim()) {
        sendJson(res, 400, { error: 'Email wajib diisi' });
        return true;
      }
      if (!password || !password.trim()) {
        sendJson(res, 400, { error: 'Password wajib diisi' });
        return true;
      }
      if (!role || !role.trim()) {
        sendJson(res, 400, { error: 'Role wajib dipilih' });
        return true;
      }

      const users = readUsers();
      const normalizedEmail = email.trim().toLowerCase();

      const existingUser = users.find(
        (u) => (u.email || '').toLowerCase() === normalizedEmail
      );
      if (existingUser) {
        sendJson(res, 400, { error: 'Email sudah terdaftar. Silakan gunakan email lain atau Sign In.' });
        return true;
      }

      const newUser = {
        id: `usr-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalizedEmail,
        password: password,
        role: role.trim(),
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      writeUsers(users);

      sendJson(res, 201, {
        success: true,
        message: 'Registrasi berhasil',
        user: {
          id: newUser.id,
          fullName: newUser.fullName,
          email: newUser.email,
          role: newUser.role,
          avatar: newUser.avatar || '',
          assignedSdrs: newUser.assignedSdrs || [],
        },
      });
      return true;
    } catch (err) {
      console.error('Error during signup:', err);
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // POST /api/auth/signin - Authenticate user against users.json
  if (pathname === '/api/auth/signin' && method === 'POST') {
    try {
      const body = await parseRequestBody(req);
      const { email, password } = body;

      if (!email || !email.trim()) {
        sendJson(res, 400, { error: 'Email wajib diisi' });
        return true;
      }
      if (!password || !password.trim()) {
        sendJson(res, 400, { error: 'Password wajib diisi' });
        return true;
      }

      const users = readUsers();
      const normalizedEmail = email.trim().toLowerCase();

      const user = users.find(
        (u) => (u.email || '').toLowerCase() === normalizedEmail
      );

      if (!user) {
        sendJson(res, 401, { error: 'Email tidak ditemukan. Silakan periksa kembali atau daftar baru.' });
        return true;
      }

      if (user.password !== password) {
        sendJson(res, 401, { error: 'Password salah. Silakan coba lagi.' });
        return true;
      }

      sendJson(res, 200, {
        success: true,
        message: 'Sign In berhasil',
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          avatar: user.avatar || '',
          assignedSdrs: user.assignedSdrs || [],
        },
      });
      return true;
    } catch (err) {
      console.error('Error during signin:', err);
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // GET /api/auth/users - List users (safe without password)
  if (pathname === '/api/auth/users' && method === 'GET') {
    const users = readUsers();
    const safeUsers = users.map((u) => ({
      id: u.id,
      fullName: u.fullName,
      email: u.email,
      role: u.role,
      avatar: u.avatar || '',
      assignedSdrs: u.assignedSdrs || [],
      createdAt: u.createdAt,
    }));
    sendJson(res, 200, safeUsers);
    return true;
  }

  // GET /api/businesses
  if (pathname === '/api/businesses' && method === 'GET') {
    if (url.searchParams.get('sync') === 'true') {
      try {
        const syncResult = await syncBusinessesWithGoogleSheets();
        sendJson(res, 200, syncResult.businesses);
        return true;
      } catch (e) {
        console.warn('Sync on GET /api/businesses?sync=true failed, returning cached:', e.message);
      }
    }
    const businesses = readBusinesses();
    sendJson(res, 200, businesses);
    return true;
  }

  // POST /api/businesses
  if (pathname === '/api/businesses' && method === 'POST') {
    try {
      const body = await parseRequestBody(req);
      const business = body.business || body;

      if (!business || !business.name) {
        sendJson(res, 400, { error: 'Business name is required' });
        return true;
      }

      if (!business.id) {
        business.id = `biz-${Date.now()}`;
      }

      const businesses = readBusinesses();
      const existingIndex = businesses.findIndex((b) => b.id === business.id);

      if (existingIndex >= 0) {
        businesses[existingIndex] = business;
      } else {
        businesses.unshift(business);
      }

      writeBusinesses(businesses);

      // Trigger Google Sheets append in background
      appendToGoogleSheet(business).catch((err) => {
        console.error('Background sheet append failed:', err);
      });

      sendJson(res, 201, {
        success: true,
        message: `Business "${business.name}" saved to database and queued for Google Sheet sync.`,
        business,
      });
      return true;
    } catch (err) {
      console.error('Error creating business:', err);
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // PUT /api/businesses/:id
  if (pathname.startsWith('/api/businesses/') && method === 'PUT') {
    try {
      const id = pathname.replace('/api/businesses/', '');
      const body = await parseRequestBody(req);
      const business = body.business || body;

      const businesses = readBusinesses();
      const index = businesses.findIndex((b) => b.id === id);

      if (index === -1) {
        sendJson(res, 404, { error: 'Business not found' });
        return true;
      }

      businesses[index] = { ...businesses[index], ...business, id };
      writeBusinesses(businesses);

      sendJson(res, 200, {
        success: true,
        message: 'Business updated successfully',
        business: businesses[index],
      });
      return true;
    } catch (err) {
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // DELETE /api/businesses/:id - Deletes from database and triggers delete in Google Spreadsheet
  if (pathname.startsWith('/api/businesses/') && method === 'DELETE') {
    try {
      const id = pathname.replace('/api/businesses/', '');
      let businesses = readBusinesses();
      const targetBiz = businesses.find((b) => b.id === id);

      if (!targetBiz) {
        sendJson(res, 404, { error: 'Business not found' });
        return true;
      }

      businesses = businesses.filter((b) => b.id !== id);
      writeBusinesses(businesses);

      // Trigger deletion in Google Sheets via Webhook in background
      let sheetDeleteResult = null;
      try {
        sheetDeleteResult = await deleteBusinessFromGoogleSheet(targetBiz.name, targetBiz.sdr);
        console.log(`[Google Sheet Delete] Requested deletion of "${targetBiz.name}" from tab [${targetBiz.sdr}]:`, sheetDeleteResult);
      } catch (delErr) {
        console.warn(`[Google Sheet Delete Error]`, delErr.message);
      }

      sendJson(res, 200, {
        success: true,
        message: `Business "${targetBiz.name}" deleted from CRM database and Google Spreadsheet.`,
        deletedBusiness: targetBiz,
        sheetResult: sheetDeleteResult,
      });
      return true;
    } catch (err) {
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // POST or GET /api/sheets/sync - Two-way sync with live Google Spreadsheet
  if (pathname === '/api/sheets/sync') {
    try {
      console.log('[API] Starting bidirectional Google Sheets sync...');
      const syncResult = await syncBusinessesWithGoogleSheets();
      sendJson(res, 200, {
        success: true,
        message: `Sync berhasil. Total ${syncResult.total} bisnis (${syncResult.removedCount} dihapus dari sheet, ${syncResult.addedCount} ditambah).`,
        ...syncResult,
      });
      return true;
    } catch (err) {
      console.error('[API Sheets Sync Error]', err);
      sendJson(res, 500, {
        success: false,
        error: `Sync gagal: ${err.message}`,
        businesses: readBusinesses(),
      });
      return true;
    }
  }

  // POST /api/upload - Handle file upload (Base64 data or multipart) and forward to Google Drive
  if (pathname === '/api/upload' && method === 'POST') {
    try {
      const body = await parseRequestBody(req);
      const { filename, base64Data, mimeType, businessName, category, folderId } = body;

      if (!filename || !base64Data) {
        sendJson(res, 400, { error: 'filename and base64Data are required' });
        return true;
      }

      // Clean base64 header if present (e.g. data:image/png;base64,...)
      const cleaned = base64Data.replace(/^data:[^;]+;base64,/, '');
      const buffer = Buffer.from(cleaned, 'base64');

      const safeName = `${Date.now()}_${path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const destPath = path.join(UPLOADS_DIR, safeName);
      fs.writeFileSync(destPath, buffer);

      let targetFolderId = folderId;
      if (!targetFolderId) {
        if (category === 'bankProof') targetFolderId = '1joeN7KNegME_zUDRS1aLYgiKL88X5BiE';
        else if (category === 'agreement') targetFolderId = '1vwC0luMGOj7jmWkZl1VzCs0yccRKDqyo';
        else targetFolderId = '17CkQxWRu8vKlhYNQUIal7xfjA7F5J82F'; // ID cards (KTP, SIM, Pasport)
      }

      let driveFileUrl = '';
      let driveFileId = '';
      let driveSyncStatus = 'local_saved';

      // Forward to Google Apps Script Webhook if configured
      let webhookUrl = '';
      try {
        const configPath = path.join(__dirname, 'config.json');
        if (fs.existsSync(configPath)) {
          const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
          if (config.webhookUrl) webhookUrl = config.webhookUrl;
        }
      } catch (e) {}

      if (webhookUrl) {
        try {
          const driveRes = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'upload',
              folderId: targetFolderId,
              category: category || 'idCard',
              filename: safeName,
              base64Data: cleaned,
              mimeType: mimeType || 'image/jpeg',
              businessName: businessName || '',
            }),
          });
          if (driveRes.ok) {
            const driveData = await driveRes.json();
            if (driveData.success) {
              driveFileUrl = driveData.fileUrl || driveData.downloadUrl || '';
              driveFileId = driveData.fileId || '';
              driveSyncStatus = 'synced_to_drive';
              console.log(`[Google Drive Upload] Successfully uploaded ${safeName} to folder [${targetFolderId}]! URL: ${driveFileUrl}`);
            }
          }
        } catch (err) {
          console.warn(`[Google Drive Upload Warning] Webhook upload failed, fallback to local:`, err.message);
        }
      }

      sendJson(res, 200, {
        success: true,
        filename: safeName,
        url: `/uploads/${safeName}`,
        driveUrl: driveFileUrl || `https://drive.google.com/drive/folders/${targetFolderId}`,
        driveFileId,
        driveSyncStatus,
        folderId: targetFolderId,
      });
      return true;
    } catch (err) {
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // GET /api/sheets/status - Sync status and recent log
  if (pathname === '/api/sheets/status' && method === 'GET') {
    const syncLogPath = path.join(DATA_DIR, 'sync_log.json');
    let logs = [];
    if (fs.existsSync(syncLogPath)) {
      try {
        logs = JSON.parse(fs.readFileSync(syncLogPath, 'utf8'));
      } catch (e) {}
    }

    sendJson(res, 200, {
      spreadsheetId: SPREADSHEET_ID,
      sdrTabs: SDR_TABS,
      recentSyncs: logs.slice(0, 20),
      totalLogged: logs.length,
    });
    return true;
  }

  // POST /api/agreements/generate - Generates agreement docx and returns Base64 & metadata
  if (pathname === '/api/agreements/generate' && method === 'POST') {
    try {
      const body = await parseRequestBody(req);
      const business = body.business || body;
      const pythonScript = path.join(__dirname, 'generate_docx.py');
      const { execFileSync } = await import('child_process');

      const isBoth = (business.kitType || '').toUpperCase().includes('MONO') &&
                     (business.kitType || '').toUpperCase().includes('MC');
      const cleanName = (business.name || 'Merchant').replace(/[^a-zA-Z0-9]/g, '_');

      const agreements = [];

      if (isBoth) {
        const monoBuf = execFileSync('python3', [pythonScript, 'mono', JSON.stringify(business)]);
        const mcBuf = execFileSync('python3', [pythonScript, 'multicam', JSON.stringify(business)]);
        agreements.push({
          type: 'mono',
          filename: `${cleanName}_Agreement_Mono.docx`,
          base64: monoBuf.toString('base64')
        });
        agreements.push({
          type: 'multicam',
          filename: `${cleanName}_Agreement_Multicam.docx`,
          base64: mcBuf.toString('base64')
        });
      } else {
        const docType = (business.kitType || '').toLowerCase().includes('mc') ? 'multicam' : 'mono';
        const buf = execFileSync('python3', [pythonScript, docType, JSON.stringify(business)]);
        agreements.push({
          type: docType,
          filename: `${cleanName}_Agreement_${docType === 'multicam' ? 'Multicam' : 'Mono'}.docx`,
          base64: buf.toString('base64')
        });
      }

      sendJson(res, 200, {
        success: true,
        filename: agreements[0].filename,
        base64: agreements[0].base64,
        agreements: agreements
      });
      return true;
    } catch (err) {
      console.error('Error generating agreement base64:', err);
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // POST or GET /api/agreements/download - Generates real filled .docx file from original templates
  if (pathname === '/api/agreements/download') {
    try {
      let docType = 'mono';
      let business = {};

      if (method === 'POST') {
        const body = await parseRequestBody(req);
        docType = (body.type || 'mono').toLowerCase();
        business = body.business || body;
      } else {
        const id = url.searchParams.get('id');
        docType = (url.searchParams.get('type') || 'mono').toLowerCase();
        const businesses = readBusinesses();
        business = businesses.find((b) => b.id === id) || { name: 'Business' };
      }

      const pythonScript = path.join(__dirname, 'generate_docx.py');
      const { execFileSync } = await import('child_process');
      const docxBuffer = execFileSync('python3', [pythonScript, docType, JSON.stringify(business)]);

      const cleanName = (business.name || 'Merchant').replace(/[^a-zA-Z0-9]/g, '_');
      const filename = `${cleanName}_Agreement_${docType.includes('mono') ? 'Mono' : 'Multicam'}.docx`;

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.end(docxBuffer);
      return true;
    } catch (err) {
      console.error('Error generating agreement docx:', err);
      sendJson(res, 500, { error: err.message });
      return true;
    }
  }

  // Default: endpoint not found
  sendJson(res, 404, { error: 'API endpoint not found' });
  return true;
}
