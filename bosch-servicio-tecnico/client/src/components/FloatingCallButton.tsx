import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function FloatingCallButton() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      // Mostrar el botón después de hacer scroll 200px
      setIsVisible(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calcular la posición Y del botón basada en el scroll (efecto de movimiento)
  const buttonTransform = `translateY(${Math.min(scrollY * 0.3, 100)}px)`;

  return (
    <>
      {/* Mobile Floating Call Button - Solo visible en móvil y después de scroll */}
      {isVisible && (
        <div 
          className="md:hidden fixed top-20 left-4 right-4 z-50 transition-transform duration-300 ease-out"
          style={{ transform: buttonTransform }}
        >
          <Button 
            className="w-full bg-[#E3000F] hover:bg-[#c2000d] text-white font-bold text-base py-5 rounded-sm shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            aria-label="Llamar ahora al servicio técnico"
          >
            <Phone className="h-5 w-5" />
            <span>Llamar Ahora</span>
          </Button>
        </div>
      )}
    </>
  );
}
