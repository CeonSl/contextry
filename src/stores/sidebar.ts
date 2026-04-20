import { atom } from "nanostores";

// Store para el estado del Sidebar
// Se inicializa en true por defecto para SSR, pero se puede sincronizar con localStorage
export const isSidebarOpen = atom<boolean>(true);

// Funciones de ayuda
export const toggleSidebar = () => isSidebarOpen.set(!isSidebarOpen.get());
export const setSidebarState = (state: boolean) => isSidebarOpen.set(state);
