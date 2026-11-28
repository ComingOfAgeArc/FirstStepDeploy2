// server/config/firebaseAdmin.js
import admin from 'firebase-admin';
import dotenv from 'dotenv';
dotenv.config();

let credential;

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  credential = admin.credential.cert(serviceAccount);
} else if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
  
  const serviceAccount = JSON.parse(
    (await import('fs')).readFileSync(process.env.FIREBASE_SERVICE_ACCOUNT_PATH, 'utf8')
  );
  credential = admin.credential.cert(serviceAccount);
} else {
  throw new Error(
    'Missing Firebase service account credentials. Set FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_SERVICE_ACCOUNT_PATH in server/.env'
  );
}

if (!admin.apps.length) {
  admin.initializeApp({ credential });
}

export default admin;
