import api from "../axios";

export async function googleLogin(credential: string) {
  const { data } = await api.post("/auth/google", { credential });
  return data;
}