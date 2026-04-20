import { useState, useRef, useEffect } from "preact/hooks";
import { useStore } from "@nanostores/preact";
import { isSidebarOpen, setSidebarState } from "../stores/sidebar";

export const useSidebarDrag = () => {
  const [isMounted, setIsMounted] = useState(false);
  const isOpen = useStore(isSidebarOpen);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const setIsOpen = (val: boolean | ((prev: boolean) => boolean)) => {
    const nextValue =
      typeof val === "function" ? val(isSidebarOpen.get()) : val;
    setSidebarState(nextValue);
  };

  // Inicializar estado desde localStorage solo en el cliente tras el montaje
  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem("sx-sidebar-open");
    if (saved !== null) {
      setIsOpen(saved === "true");
    }
  }, []);

  // Guardar el estado cada vez que cambie isOpen (solo después de montar)
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("sx-sidebar-open", isOpen.toString());
      // Disparar evento personalizado para que el Layout se actualice instantáneamente
      window.dispatchEvent(new CustomEvent("sx-sidebar-change"));
    }
  }, [isOpen, isMounted]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setCurrentX(e.clientX);
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!isDragging) return;

      const diff = currentX - startX;
      // Si el movimiento fue mínimo (menos de 5px), lo tratamos como un clic
      const isClick = Math.abs(diff) < 5;

      if (isOpen) {
        // Si está abierto y damos un clic en el borde o arrastramos > 50px a la izquierda, cerrar
        if (isClick || diff < -50) {
          setIsOpen(false);
        }
      } else {
        // Si está cerrado y damos un clic o arrastramos > 50px a la derecha, abrir
        if (isClick || diff > 50) {
          setIsOpen(true);
        }
      }

      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, startX, currentX, isOpen]);

  const handleMouseDown = (e: MouseEvent) => {
    const rect = sidebarRef.current?.getBoundingClientRect();

    // Si está cerrado, permitir iniciar el drag desde los primeros 20px de la pantalla
    if (!isOpen && e.clientX > 20) return;

    // Si está abierto, solo permitir arrastrar desde el borde derecho (zona de 20px)
    if (isOpen && rect && e.clientX < rect.right - 20) return;

    setIsDragging(true);
    setStartX(e.clientX);
    setCurrentX(e.clientX);
  };

  const dragOffset = isDragging ? currentX - startX : 0;
  const currentWidth = isOpen
    ? Math.max(0, Math.min(256, 256 + dragOffset))
    : isDragging
      ? Math.max(0, Math.min(256, dragOffset))
      : 0;

  return {
    isMounted,
    isOpen,
    setIsOpen,
    isDragging,
    sidebarRef,
    handleMouseDown,
    currentWidth,
  };
};
