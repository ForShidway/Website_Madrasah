
// src/lib/firebaseAdmin.ts
import { initializeApp, cert, getApps, App } from 'firebase-admin/app';
import { getAuth, Auth } from 'firebase-admin/auth';

let app: App;

if (!getApps().length) {
  console.log('Initializing Firebase Admin...');
  
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  console.log('Firebase Admin Config Check:');
  console.log('Project ID:', projectId ? '✅ Set' : '❌ Missing');
  console.log('Client Email:', clientEmail ? '✅ Set' : '❌ Missing');
  console.log('Private Key:', privateKey ? '✅ Set (length: ' + privateKey.length + ')' : '❌ Missing');

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Missing Firebase Admin credentials in environment variables');
  }

  app = initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey: privateKey.replace(/\\n/g, '\n'),
    }),
  });

  console.log('✅ Firebase Admin initialized successfully');
} else {
  app = getApps()[0];
  console.log('Using existing Firebase Admin app');
}

export const adminAuth = getAuth(app);