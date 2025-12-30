import { ReactNode } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import FloatingCallButton from "@/components/FloatingCallButton";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Bar - Technical/Official feel */}
      <div className="bg-[#F2F4F7] border-b border-gray-200 py-2 text-xs font-medium text-gray-600 hidden md:block">
        <div className="container flex justify-between items-center">
          <span>Servicio Técnico. Bosch Barcelona</span>
          <div className="flex gap-4">
            <span>Repuestos Originales</span>
            <span>Garantía 6 Meses</span>
            <span>Atención Inmediata</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container py-4 flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              {/* Bosch Logo Simulation using text for now, or SVG if available */}
              <div className="font-black text-2xl tracking-tighter text-[#E3000F]">
                BOSCH
              </div>
              <div className="h-8 w-px bg-gray-300 mx-1 hidden sm:block"></div>
              <div className="flex flex-col leading-none hidden sm:flex">
                <span className="font-bold text-[#003B6A] text-sm uppercase tracking-wide">Servicio Técnico.</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicios" className="text-gray-700 hover:text-[#005691] font-medium text-sm transition-colors">Servicios</a>
            <a href="#reparaciones" className="text-gray-700 hover:text-[#005691] font-medium text-sm transition-colors">Qué Reparamos</a>
            <a href="#proceso" className="text-gray-700 hover:text-[#005691] font-medium text-sm transition-colors">Proceso</a>
            <a href="#contacto" className="text-gray-700 hover:text-[#005691] font-medium text-sm transition-colors">Contacto</a>
            
            <Button className="bg-[#E3000F] hover:bg-[#c2000d] text-white font-bold rounded-sm shadow-md transition-all hover:shadow-lg flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>Llamar Ahora</span>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-[#003B6A]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
            <div className="container py-4 flex flex-col gap-4">
              <a href="#servicios" className="text-gray-700 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Servicios</a>
              <a href="#reparaciones" className="text-gray-700 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Qué Reparamos</a>
              <a href="#proceso" className="text-gray-700 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Proceso</a>
              <a href="#contacto" className="text-gray-700 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Contacto</a>
              <Button className="bg-[#E3000F] text-white w-full justify-center mt-2 rounded-sm">
                <Phone className="h-4 w-4 mr-2" /> Llamar Ahora
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Mobile Floating Call Button with Dynamic Scroll Effect */}
      <FloatingCallButton />

      {/* Footer */}
      <footer className="bg-[#003B6A] text-white pt-16 pb-8">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="font-black text-2xl tracking-tighter text-white mb-6">
                BOSCH <span className="font-normal text-sm opacity-70 block mt-1">SERVICIO TÉCNICO.</span>
              </div>
              <p className="text-blue-100 text-sm leading-relaxed max-w-xs">
                Más de 20 años de experiencia ofreciendo reparaciones profesionales con repuestos originales y garantía en Barcelona.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-6 border-b border-blue-800 pb-2 inline-block">Contacto Directo</h3>
              <ul className="space-y-4 text-blue-100">
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#E3000F] mt-0.5" />
                  <div>
                    <span className="block text-white font-bold">Atención Telefónica</span>
                    <span className="text-sm">Lunes a Viernes: 8:00 - 20:00</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded-full bg-[#E3000F] flex items-center justify-center text-[10px] font-bold mt-0.5">B</div>
                  <div>
                    <span className="block text-white font-bold">Zona de Servicio</span>
                    <span className="text-sm">Barcelona capital y área metropolitana</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-6 border-b border-blue-800 pb-2 inline-block">Servicios</h3>
              <ul className="space-y-2 text-blue-100 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Reparación de Lavadoras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reparación de Frigoríficos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reparación de Lavavajillas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reparación de Hornos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mantenimiento Preventivo</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-blue-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-300">
            <p>&copy; {new Date().getFullYear()} Servicio Técnico. Bosch Barcelona. Todos los derechos reservados.</p>
            <p className="mt-2 text-[10px] opacity-70">No somos servicio técnico oficial. Las marcas y logotipos se utilizan solo como referencia.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Aviso Legal</a>
              <a href="#" className="hover:text-white">Política de Privacidad</a>
              <a href="#" className="hover:text-white">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
