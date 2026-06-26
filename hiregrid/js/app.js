// ============================================
//  HIREGRID — MAIN APP SCRIPT
//  Add UI interactions and future page logic here
// ============================================

import { auth } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Watch auth state — update nav when user logs in/out
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Logged in as:", user.email);
    // TODO: swap Login/Signup buttons for a profile avatar
  } else {
    console.log("No user logged in.");
  }
});
