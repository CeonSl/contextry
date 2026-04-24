import { cn } from "@lib/utils";
import { SidebarLink } from "./Sidebar/SidebarLink";
export type { SidebarItemData, SidebarProps } from "../types/sidebar";
import { useStore } from "@nanostores/preact";
import { userStore } from "../stores/user";
import type { SidebarProps } from "./Sidebar";
import { useSidebarDrag } from "../hooks/useSidebarDrag";

export const Sidebar = ({
    items = [],
    version = "v0.0.0"
}: SidebarProps) => {
    // Usamos el hook personalizado para toda la lógica de arrastre y estado
    const {
        isMounted,
        isOpen,
        setIsOpen,
        isDragging,
        sidebarRef,
        handleMouseDown,
        currentWidth
    } = useSidebarDrag();

    // Usamos el store de usuario
    const user = useStore(userStore);
    const userName = user?.name || "Invitado";
    const userEmail = user?.email || "sin@sesion.com";

    return (
        <>
            {/* Solo renderizamos controles flotantes si estamos montados en el cliente y está realmente cerrado */}
            {isMounted && !isOpen && (
                <div
                    onMouseDown={handleMouseDown}
                    className="fixed top-0 left-0 w-6 h-full z-[70] cursor-ew-resize group"
                    title="Arrastra para abrir"
                >
                    <div className="absolute inset-y-0 left-0 w-1 bg-sx-accent/10 group-hover:bg-sx-accent/40 transition-colors" />
                    {/* Indicador central más ancho y visible */}
                    <div className="absolute top-1/2 left-0 w-1.5 h-16 -translate-y-1/2 bg-sx-accent/30 rounded-r-full group-hover:bg-sx-accent/70 transition-all opacity-0 group-hover:opacity-100" />
                </div>
            )}

            {/* Solo renderizamos el perfil flotante si estamos montados en el cliente y está cerrado */}
            {isMounted && !isOpen && (
                <div className={cn(
                    "fixed top-4 left-4 z-[60] flex items-center gap-2 group animate-in fade-in slide-in-from-left-2 duration-300",
                    isDragging && "opacity-0 pointer-events-none transition-opacity duration-200"
                )}>
                    <button
                        onClick={() => setIsOpen(true)}
                        className="p-2.5 bg-sx-bg/90 backdrop-blur-xl border border-white/10 rounded-xl text-sx-accent hover:bg-sx-accent/20 hover:scale-105 transition-all duration-200 shadow-2xl flex items-center justify-center"
                        title="Abrir Sidebar"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>

                    {/* Card de usuario pequeña al costado del botón - Ahora visible siempre */}
                    <div className="flex items-center gap-2.5 bg-sx-bg/80 backdrop-blur-xl border border-white/10 py-1.5 pl-1.5 pr-4 rounded-xl shadow-2xl transform translate-x-0 opacity-100 transition-all duration-300">
                        <div className="h-8 w-8 rounded-lg bg-sx-accent/20 flex items-center justify-center text-[10px] font-bold text-sx-accent border border-sx-accent/30 shadow-inner">
                            {userName.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-sx-text tracking-tight">{userName}</span>
                            <span className="text-[10px] text-sx-muted/80 tracking-tighter">{userEmail}</span>
                        </div>
                    </div>
                </div>
            )}

            <aside
                ref={sidebarRef}
                onMouseDown={handleMouseDown}
                style={{
                    width: isMounted ? `${currentWidth}px` : '256px',
                    minWidth: (isMounted && isDragging) ? '0px' : undefined,
                    cursor: isDragging ? 'grabbing' : 'default',
                    overflow: 'hidden',
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                    msUserSelect: 'none'
                }}
                className={cn(
                    "relative inset-y-0 left-0 z-50 flex flex-col border-r border-white/5 bg-sx-bg transition-all duration-300 ease-in-out shadow-2xl overflow-hidden select-none",
                    isDragging && "transition-none",
                    isMounted && !isOpen && "border-r-0"
                )}
            >
                {/* Contenedor interno con ancho fijo para que el contenido no se deforme al encoger el sidebar */}
                <div className="w-64 flex flex-col h-full shrink-0">
                    {/* Indicador visual de drag en el borde */}
                    <div className="absolute top-0 right-0 w-1.5 h-full cursor-ew-resize hover:bg-sx-accent/20 transition-colors group z-[60]">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-8 bg-white/10 rounded-full group-hover:bg-sx-accent/40" />
                    </div>

                    <div className="border-b border-white/5 p-4 py-6">
                        <div className="flex items-center gap-3 rounded-xl  ">
                            <div className="h-10 w-10 rounded-lg bg-sx-accent/20 flex items-center justify-center text-xs font-bold text-sx-accent border border-sx-accent/30 shadow-inner">
                                {userName.substring(0, 2).toUpperCase()}
                            </div>
                            <div className="flex flex-col overflow-hidden">
                                <span className="truncate text-sm font-semibold text-sx-text">{userName}</span>
                                <span className="truncate text-xs text-sx-muted/80 tracking-tight">{userEmail}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex h-12 items-center px-6 mt-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sx-muted/40">Navegación</span>
                    </div>

                    <nav className="flex-1 overflow-y-auto p-4 space-y-1.5 mt-2">
                        {items.map((item, index) => (
                            <SidebarLink key={index} {...item} />
                        ))}
                    </nav>

                    {/* Version at the bottom */}
                    <div className="p-5 flex flex-col items-center border-t border-white/5 bg-sx-surface/30">
                        <div className="flex items-center gap-2 mb-2 bg-sx-bg/50 px-3 py-1 rounded-full border border-white/5">
                            <div className="h-1.5 w-1.5 rounded-full bg-sx-success animate-pulse shadow-[0_0_8px_rgba(var(--sx-success),0.5)]" />
                            <span className="text-[9px] font-bold uppercase tracking-wider text-sx-muted/70">System Active</span>
                        </div>
                        <span className="text-[10px] font-mono text-sx-accent flex items-center gap-1.5">
                            <span className="text-sx-accent/60">VERSION</span> {version}
                        </span>
                    </div>
                </div>
            </aside>
        </>
    );
};
