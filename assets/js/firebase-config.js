/**
 * HAVEN Luxury Real Estate — Firebase Backend Configuration (Auth + Cloud Firestore)
 * Project: heven-luxury-real-estate-web
 * Uses Firebase v10 Compat SDK (loaded via CDN in index.html and admin.html)
 */

(function () {
  const ADMIN_EMAIL = "valangarmayuri@gmail.com";

  const firebaseConfig = {
    apiKey: "AIzaSyCry6CP1ANJn2FxmjBTgtRwnB0RBItaxEo",
    authDomain: "heven-luxury-real-estate-web.firebaseapp.com",
    projectId: "heven-luxury-real-estate-web",
    storageBucket: "heven-luxury-real-estate-web.firebasestorage.app",
    messagingSenderId: "235519585482",
    appId: "1:235519585482:web:d88cb6c6c83b6c0e9a5833",
    measurementId: "G-7VVQ9MX7ZT"
  };

  if (!window.firebase) {
    console.error("Firebase SDK failed to load. Check your internet connection.");
    return;
  }

  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const db = firebase.firestore();
  const FieldValue = firebase.firestore.FieldValue;

  const isAuthorizedEmail = (email) =>
    typeof email === "string" && email.trim().toLowerCase() === ADMIN_EMAIL;

  function formatAuthError(err) {
    const code = err && err.code ? err.code : "";
    switch (code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Invalid email or password. Please try again.";
      case "auth/too-many-requests":
        return "Too many failed attempts. Please wait a few minutes and try again.";
      case "auth/network-request-failed":
        return "Network error. Please check your internet connection.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/weak-password":
        return "Password must be at least 6 characters long.";
      case "auth/requires-recent-login":
        return "For security, please log out and sign in again before changing your password.";
      default:
        return err && err.message ? err.message : "Authentication failed.";
    }
  }

  function formatFirestoreError(err) {
    if (err && err.code === "permission-denied") {
      return "Permission denied by Firestore Security Rules. Make sure you are signed in as " + ADMIN_EMAIL + " and rules are published.";
    }
    return err && err.message ? err.message : "Database operation failed.";
  }

  // Convert Firestore snapshot doc to plain JS object
  function docToObject(doc) {
    const data = doc.data() || {};
    return Object.assign({}, data, { id: doc.id });
  }

  window.havenFirebase = {
    ADMIN_EMAIL,
    app,
    auth,
    db,
    isAuthorizedEmail,
    formatAuthError,
    formatFirestoreError,

    // --- Admin Authentication ---
    onAdminAuthChange(callback) {
      return auth.onAuthStateChanged((user) => {
        if (user && isAuthorizedEmail(user.email)) {
          callback(user);
        } else {
          if (user && !isAuthorizedEmail(user.email)) {
            auth.signOut().catch(() => {});
          }
          callback(null);
        }
      });
    },

    async signInAdmin(emailInput, passwordInput) {
      const email = (emailInput || "").trim().toLowerCase();
      if (!isAuthorizedEmail(email)) {
        const err = new Error(
          `Access Denied: Unauthorized account (${email || "unknown"}). Only ${ADMIN_EMAIL} is permitted to access the HAVEN Executive Portal.`
        );
        err.code = "haven/unauthorized-email";
        throw err;
      }
      const cred = await auth.signInWithEmailAndPassword(email, passwordInput);
      if (!cred.user || !isAuthorizedEmail(cred.user.email)) {
        await auth.signOut();
        throw new Error(`Access Denied: Only ${ADMIN_EMAIL} is authorized.`);
      }
      return cred.user;
    },

    async signOutAdmin() {
      await auth.signOut();
    },

    async sendAdminPasswordReset(emailInput) {
      const email = (emailInput || ADMIN_EMAIL).trim().toLowerCase();
      if (!isAuthorizedEmail(email)) {
        throw new Error(`Password reset is restricted to ${ADMIN_EMAIL}.`);
      }
      await auth.sendPasswordResetEmail(email);
    },

    async changeAdminPassword(currentPassword, newPassword) {
      const user = auth.currentUser;
      if (!user || !isAuthorizedEmail(user.email)) {
        throw new Error("Please sign in as administrator first.");
      }
      if (!newPassword || newPassword.length < 6) {
        throw new Error("New password must be at least 6 characters long.");
      }
      const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
      await user.reauthenticateWithCredential(credential);
      await user.updatePassword(newPassword);
    },

    // --- Properties (Cloud Firestore Real-Time) ---
    subscribeProperties(onData, onError) {
      return db
        .collection("properties")
        .onSnapshot(
          (snapshot) => {
            const list = snapshot.docs.map(docToObject);
            list.sort((a, b) => {
              const ta = a.createdAtMs || (a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0);
              const tb = b.createdAtMs || (b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0);
              return tb - ta;
            });
            onData(list, snapshot.empty);
          },
          (err) => {
            console.error("Firestore properties listener error:", err);
            if (onError) onError(err);
          }
        );
    },

    async saveProperty(prop) {
      const id = prop.id || `haven-${Date.now()}`;
      const payload = Object.assign({}, prop, {
        id,
        createdAt: FieldValue.serverTimestamp(),
        createdAtMs: prop.createdAtMs || Date.now(),
        updatedAt: FieldValue.serverTimestamp()
      });
      await db.collection("properties").doc(id).set(payload, { merge: true });
      return payload;
    },

    async updateProperty(id, patch) {
      await db.collection("properties").doc(id).update(
        Object.assign({}, patch, { updatedAt: FieldValue.serverTimestamp() })
      );
    },

    async deleteProperty(id) {
      await db.collection("properties").doc(id).delete();
    },

    async seedSampleProperties(sampleList) {
      const batch = db.batch();
      const baseTime = Date.now();
      sampleList.forEach((prop, index) => {
        const ref = db.collection("properties").doc(prop.id);
        batch.set(
          ref,
          Object.assign({}, prop, {
            createdAt: FieldValue.serverTimestamp(),
            createdAtMs: baseTime - index * 1000,
            updatedAt: FieldValue.serverTimestamp()
          }),
          { merge: true }
        );
      });
      await batch.commit();
      return sampleList.length;
    },

    // --- Client Showing Inquiries (Public Create, Admin Read/Delete) ---
    async addInquiry(inquiry) {
      const docRef = await db.collection("inquiries").add(
        Object.assign({}, inquiry, {
          createdAt: FieldValue.serverTimestamp(),
          createdAtMs: Date.now()
        })
      );
      return docRef.id;
    },

    subscribeInquiries(onData, onError) {
      return db
        .collection("inquiries")
        .onSnapshot(
          (snapshot) => {
            const list = snapshot.docs.map(docToObject);
            list.sort((a, b) => {
              const ta = a.createdAtMs || (a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0);
              const tb = b.createdAtMs || (b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0);
              return tb - ta;
            });
            onData(list);
          },
          (err) => {
            console.error("Firestore inquiries listener error:", err);
            if (onError) onError(err);
          }
        );
    },

    async deleteInquiry(id) {
      await db.collection("inquiries").doc(id).delete();
    }
  };
})();
