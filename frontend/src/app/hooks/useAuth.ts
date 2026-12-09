import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { fetchMe, loginUser, logoutUser, registerUser } from "../lib/api/auth";
import { googleLogin } from "../lib/api/auth.api";

export function useRegister() {
    const router = useRouter();
    return useMutation({
        mutationFn: registerUser,
        onSuccess: () => router.push("/login")
    })
}

export const RegisterUser = useRegister;

export function useLogin() {
    const router = useRouter();
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: loginUser,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["me"] });
            router.push('/dashboard');
        },
    })
}

export function useLogout() {
    const router = useRouter();
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: logoutUser,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["me"] });
            router.push("/login");
        }
    })
}

export function useCurrentUser() {
    return useQuery({
        queryKey: ["me"],
        queryFn: async () => (await fetchMe()).data.user,
        retry: false, // 401 (not logged in) should fail fast, not retry  
    })
}



export function useGoogleLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (credential: string) => googleLogin(credential),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      router.push("/dashboard");
    },
  });
}