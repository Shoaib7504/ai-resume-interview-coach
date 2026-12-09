export interface RegisterData {
    name: string;
    email: string;
    password: string;
}

export interface LoginData {
    email: string;
    password: string;
}
export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string | null;
    googleId?: string | null;
    targetRole?: string | null;
    createdAt: string;
    updatedAt: string;
}