"use client";

import {
  auth,
  googleProvider,
  //  facebookProvider
} from "./firebase";
import { signInWithPopup, OAuthProvider } from "firebase/auth";

export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user; // only return firebase user
};

// export const loginWithFacebook = async () => {
//   const result = await signInWithPopup(auth, facebookProvider);
//   return result.user;
// };

export const loginWithApple = async () => {
  const provider = new OAuthProvider("apple.com");
  provider.addScope("email");
  provider.addScope("name");

  const result = await signInWithPopup(auth, provider);
  return result.user;
};
