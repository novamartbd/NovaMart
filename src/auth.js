
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import {
  doc,
  getDoc
} from "firebase/firestore";

import { auth, db } from "./firebase.js";

// Admin Login
export async function loginAdmin(email, password) {
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = result.user;

    // Check Admin Permission
    const adminRef = doc(db, "admins", user.uid);
    const adminSnap = await getDoc(adminRef);

    if (!adminSnap.exists()) {
      await signOut(auth);
      throw new Error("Admin account not authorized.");
    }

    const adminData = adminSnap.data();

    if (
      adminData.role !== "super_admin" ||
      adminData.active !== true
    ) {
      await signOut(auth);
      throw new Error("Access denied. Admin permission required.");
    }

    return {
      success: true,
      user: user,
      admin: adminData
    };

  } catch (error) {
    console.error("Admin Login Error:", error);
    throw error;
  }
}

// Admin Logout
export async function logoutAdmin() {
  await signOut(auth);
}

// Check Login Session
export function checkAdminSession(callback) {
  return onAuthStateChanged(auth, callback);
}
