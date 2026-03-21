import type { Request, Response, NextFunction } from "express";
import admin from "firebase-admin";
import fs from "node:fs";

function initFirebaseAdmin() {
  if (admin.apps.length > 0) return;

  const path = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  const raw = path
    ? fs.readFileSync(path, "utf8")
    : json;

  if (!raw) {
    throw new Error(
      "Missing Firebase service account credentials. Provide FIREBASE_SERVICE_ACCOUNT_PATH (recommended) or FIREBASE_SERVICE_ACCOUNT_JSON."
    );
  }

  const serviceAccount = JSON.parse(raw) as admin.ServiceAccount;
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export type AuthenticatedRequest = Request & {
  auth?: {
    uid: string;
    email?: string;
  };
};

export async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    initFirebaseAdmin();

    const authHeader = req.header("authorization") || "";
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      return res.status(401).json({ error: "Missing Authorization header" });
    }

    const token = match[1];
    const decoded = await admin.auth().verifyIdToken(token);

    req.auth = {
      uid: decoded.uid,
      email: decoded.email,
    };

    return next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
