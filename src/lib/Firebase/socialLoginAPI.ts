"use client";

import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

export const socialLoginAPI = async (firebaseUser: any, socialType: any) => {
  const payload = {
    socialId: firebaseUser.uid,
    email: firebaseUser.email ?? "",
    name: firebaseUser.displayName ?? "",
    image: firebaseUser.photoURL ?? "",
    socialType,
  };

  return await postAPI(APIS.AUTH_LOGIN, payload);
};
