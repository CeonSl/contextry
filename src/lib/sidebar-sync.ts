/**
 * Utilidad para sincronizar el estado del Sidebar con el resto del layout de la aplicación.
 * Esta clase maneja la comunicación entre el isla de Preact y el DOM tradicional de Astro/Main.
 */
class SidebarStateSync {
  private static STORAGE_KEY = "sx-sidebar-open";
  private static EVENT_NAME = "sx-sidebar-change";

  /**
   * Inicializa los listeners necesarios para que el layout responda al Sidebar.
   */
  static init() {
    if (typeof window === "undefined") return;

    // Sincronización inmediata
    const runUpdate = () => {
      this.updateLayout();
    };

    runUpdate();

    // 1. Escuchar el evento personalizado disparado por el Sidebar (instantáneo)
    window.addEventListener(this.EVENT_NAME, runUpdate);

    // 2. Escuchar cambios de navegación (Astro SPA)
    document.addEventListener("astro:after-navigation", runUpdate);

    // 3. Escuchar cambios desde otras pestañas/ventanas
    window.addEventListener("storage", (e) => {
      if (e.key === this.STORAGE_KEY) runUpdate();
    });

    // 4. Polling de seguridad (opcional, pero útil para sincronización de bordes al arrastrar)
    setInterval(runUpdate, 100);
  }

  /**
   * Notifica a todos los componentes que el estado del Sidebar ha cambiado.
   * Útil para ser llamado desde la isla de Preact.
   */
  static notifyChange() {
    window.dispatchEvent(new CustomEvent(this.EVENT_NAME));
  }

  /**
   * Aplica los cambios visuales al contenedor principal.
   */
  private static updateLayout() {
    const main = document.getElementById("main-content");

    if (!main) {
      console.warn("SidebarSync: No se encontró #main-content en el DOM");
      return;
    }

    const isOpen = localStorage.getItem(this.STORAGE_KEY) !== "false";
    // Aplicamos el padding dinámico basado en el estado
    main.style.setProperty("padding-top", !isOpen ? "40px" : "0px");
  }
}

// Inicializar inmediatamente si estamos en el cliente
if (typeof window !== "undefined") {
  SidebarStateSync.init();
}

export default SidebarStateSync;
