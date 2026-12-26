import React, { createContext, useContext, useMemo, useState } from "react";
import { readJSON, writeJSON } from "../utils/storage";

// Demo-only authentication: one account, kept in this browser's localStorage
// in plain text. Replace with a real backend before handling real users.
const USER_KEY = "user";
const SESSION_KEY = "isLoggedIn";

const AuthContext = createContext(null);

const normaliseEmail = (email) => email.trim().toLowerCase();

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(() => readJSON(USER_KEY, null));
  const [loggedIn, setLoggedIn] = useState(
    () => readJSON(SESSION_KEY, false) === true
  );

  const value = useMemo(() => {
    const saveAccount = (next) => {
      setAccount(next);
      return writeJSON(USER_KEY, next);
    };
    return {
      // A session without an account (e.g. cleared storage) is signed out.
      user: loggedIn && account ? account : null,
      signUp: (details) =>
        saveAccount({ ...details, email: details.email.trim() }),
      signIn: (email, password) => {
        const matches =
          account?.email &&
          normaliseEmail(account.email) === normaliseEmail(email) &&
          account.password === password;
        if (!matches) return false;
        writeJSON(SESSION_KEY, true);
        setLoggedIn(true);
        return true;
      },
      signOut: () => {
        writeJSON(SESSION_KEY, false);
        setLoggedIn(false);
      },
      updateProfile: (changes) => saveAccount({ ...account, ...changes }),
    };
  }, [account, loggedIn]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
