import { atom } from "nanostores";

export interface UserData {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "user" | "admin";
}

// Store para los datos del usuario
export const userStore = atom<UserData | null>(null);
// Store para el estado de autenticación (opcional, para conveniencia)
export const isAuthenticated = atom<boolean>(false);

// Funciones de acción
export const setUser = (user: UserData) => {
  userStore.set(user);
  isAuthenticated.set(true);
};

export const logout = () => {
  userStore.set(null);
  isAuthenticated.set(false);
  // Aquí podrías limpiar cookies/tokens si fuera necesario
  console.log("Sesión cerrada correctamente");
};
