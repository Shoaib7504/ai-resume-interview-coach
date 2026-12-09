import api from "../axios";

export async function googleLogin(credential: string) {
  const { data } = await api.post("/auth/google", { credential });
  return data;
}

export async function updateProfile(data: { name?: string; targetRole?: string }) {
  const { data: res } = await api.patch("/auth/me", data);
  return res;
}