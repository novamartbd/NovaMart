
import {
  checkAdminSession,
  logoutAdmin
} from "./auth.js";

import { db } from "./firebase.js";

import {
  doc,
  getDoc
} from "firebase/firestore";

// Admin Dashboard Protection
export function protectDashboard() {
  const unsubscribe = checkAdminSession(async (user) => {
    if (!user) {
      window.location.replace("/admin.html");
      return;
    }

    try {
      const adminRef = doc(db, "admins", user.uid);
      const adminSnap = await getDoc(adminRef);

      if (!adminSnap.exists()) {
        await logoutAdmin();
        window.location.replace("/admin.html");
        return;
      }

      const adminData = adminSnap.data();

      if (
        adminData.role !== "super_admin" ||
        adminData.active !== true
      ) {
        await logoutAdmin();
        window.location.replace("/admin.html");
        return;
      }

      // Display Admin Information
      const emailElement = document.getElementById("adminEmail");

      if (emailElement) {
        emailElement.textContent = user.email || "Admin";
      }

      const nameElement = document.getElementById("adminName");

      if (nameElement) {
        nameElement.textContent =
          adminData.name || "Super Admin";
      }

    } catch (error) {
      console.error("Dashboard verification failed:", error);
      await logoutAdmin();
      window.location.replace("/admin.html");
    }
  });

  return unsubscribe;
}

// Admin Logout
export async function handleAdminLogout() {
  try {
    await logoutAdmin();
    window.location.replace("/admin.html");
  } catch (error) {
    console.error("Logout failed:", error);
    alert("Logout failed. Please try again.");
  }
}
