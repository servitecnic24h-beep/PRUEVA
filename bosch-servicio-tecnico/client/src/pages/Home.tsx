import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Check, Phone, Clock, Shield, Wrench, MapPin, Star, ArrowRight, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Home() {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative bg-[#003B6A] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#003B6A] via-[#003B6A]/90 to-transparent z-10"></div>
          <img 
            src="/images/hero_technician.jpg" 
            alt="Técnico especializado reparando lavadora" 
            className="w-full h-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </div>
        
        <div className="container relative z-20 py-20 md:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#E3000F] text-white px-3 py-1 text-xs font-bold uppercase tracking-wider mb-6 rounded-sm" role="status" aria-live="polite">
              <Shield className="h-3 w-3" aria-hidden="true" /> Servicio de Electrodomésticos
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 font-roboto">
              Servicio Técnico. <br/>
              <span className="text-blue-200">Bosch en Barcelona</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 font-light leading-relaxed">
              Reparación profesional el mismo día con repuestos originales y 6 meses de garantía. Técnicos especializados con más de 20 años de experiencia.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-[#E3000F] hover:bg-[#c2000d] text-white font-bold text-lg px-8 py-6 rounded-sm shadow-lg hover:shadow-xl transition-all flex items-center gap-3" aria-label="Llamar ahora al servicio técnico">
                <Phone className="h-5 w-5" aria-hidden="true" /> Llamar Ahora
              </Button>
              <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#003B6A] font-bold text-lg px-8 py-6 rounded-sm transition-all">
                Solicitar Diagnóstico
              </Button>
            </div>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm font-medium text-blue-200" role="list">
              <div className="flex items-center gap-2" role="listitem">
                <Check className="h-5 w-5 text-[#E3000F]" aria-hidden="true" />
                <span>Técnicos Especializados</span>
              </div>
              <div className="flex items-center gap-2" role="listitem">
                <Check className="h-5 w-5 text-[#E3000F]" aria-hidden="true" />
                <span>Repuestos Originales</span>
              </div>
              <div className="flex items-center gap-2" role="listitem">
                <Check className="h-5 w-5 text-[#E3000F]" aria-hidden="true" />
                <span>Presupuesto Sin Compromiso</span>
              </div>
              <div className="flex items-center gap-2" role="listitem">
                <Check className="h-5 w-5 text-[#E3000F]" aria-hidden="true" />
                <span>Sin Letra Pequeña</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST INDICATORS (Micro-confianza) */}
      <section className="bg-[#F2F4F7] py-12 border-b border-gray-200" aria-label="Indicadores de confianza">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 p-6 bg-white rounded-sm shadow-sm border-l-4 border-[#003B6A]">
              <div className="bg-blue-50 p-3 rounded-full">
                <Clock className="h-6 w-6 text-[#003B6A]" />
              </div>
              <div>
                <h3 className="font-bold text-[#003B6A] text-lg mb-1">Atención Rápida</h3>
                <p className="text-gray-600 text-sm">Sabemos que una avería no puede esperar. Siempre que es posible, atendemos el mismo día.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 bg-white rounded-sm shadow-sm border-l-4 border-[#003B6A]">
              <div className="bg-blue-50 p-3 rounded-full">
                <Wrench className="h-6 w-6 text-[#003B6A]" />
              </div>
              <div>
                <h3 className="font-bold text-[#003B6A] text-lg mb-1">Diagnóstico Honesto</h3>
                <p className="text-gray-600 text-sm">Evaluamos el equipo antes de presupuestar. Solo reparamos si tú aceptas el presupuesto.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 bg-white rounded-sm shadow-sm border-l-4 border-[#003B6A]">
              <div className="bg-blue-50 p-3 rounded-full">
                <Shield className="h-6 w-6 text-[#003B6A]" />
              </div>
              <div>
                <h3 className="font-bold text-[#003B6A] text-lg mb-1">Garantía de Calidad</h3>
                <p className="text-gray-600 text-sm">6 meses de garantía en piezas originales y mano de obra. Confianza total.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE REPAIR */}
      <section id="reparaciones" className="py-20 bg-white" aria-labelledby="reparaciones-heading">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#E3000F] font-bold uppercase tracking-wider text-sm mb-2 block">Nuestros Servicios</span>
            <h2 id="reparaciones-heading" className="text-3xl md:text-4xl font-black text-[#003B6A] mb-4">¿Qué Reparamos?</h2>
            <p className="text-gray-600 text-lg">
              Reparamos todos los electrodomésticos Bosch, tanto domésticos como de uso habitual en viviendas y negocios. Diagnóstico preciso desde la primera visita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Lavadoras", icon: "washing-machine" },
              { name: "Lavavajillas", icon: "dishwasher" },
              { name: "Frigoríficos", icon: "fridge" },
              { name: "Hornos", icon: "oven" },
              { name: "Secadoras", icon: "dryer" },
              { name: "Vitrocerámicas", icon: "hob" },
              { name: "Campanas", icon: "hood" },
              { name: "Otros Equipos", icon: "other" }
            ].map((item, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-gray-100 rounded-sm overflow-hidden">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#F2F4F7] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#003B6A] transition-colors duration-300">
                    {/* Placeholder icons - in real implementation would use specific SVGs */}
                    <Wrench className="h-8 w-8 text-[#003B6A] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">Reparación y mantenimiento con piezas originales.</p>
                  <span className="text-[#E3000F] text-sm font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    Solicitar <ChevronRight className="h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 bg-[#F2F4F7] rounded-sm p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <img 
                src="/images/bosch_appliances.jpg" 
                alt="Colección de electrodomésticos modernos" 
                className="rounded-sm shadow-md w-full h-64 object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold text-[#003B6A] mb-4">Repuestos 100% Originales</h3>
              <p className="text-gray-600 mb-6">
                No nos la jugamos con recambios genéricos. Utilizamos exclusivamente piezas originales Bosch para asegurar la durabilidad de tu reparación y el correcto funcionamiento de tu electrodoméstico.
              </p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-gray-700">
                  <Check className="h-5 w-5 text-[#E3000F]" /> Mayor vida útil del aparato
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <Check className="h-5 w-5 text-[#E3000F]" /> Ajuste perfecto y seguridad
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <Check className="h-5 w-5 text-[#E3000F]" /> Garantía oficial del fabricante
                </li>
              </ul>
              <Button className="bg-[#003B6A] text-white hover:bg-[#002a4d] rounded-sm">
                Más Información
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-[#003B6A] text-white relative overflow-hidden" aria-label="Razones para elegir nuestro servicio">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <span className="text-[#E3000F] font-bold uppercase tracking-wider text-sm mb-2 block">Diferenciación Real</span>
              <h2 className="text-3xl md:text-4xl font-black mb-6">¿Por qué elegir nuestro Servicio Técnico.?</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="bg-white/10 p-3 rounded-sm h-fit">
                    <Shield className="h-6 w-6 text-[#E3000F]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Servicio Directo y Personalizado</h3>
                    <p className="text-blue-100 leading-relaxed">
                      Ofrecemos un trato cercano y profesional, adaptándonos a tus horarios y necesidades. Sin complicaciones.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-white/10 p-3 rounded-sm h-fit">
                    <Phone className="h-6 w-6 text-[#E3000F]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Trato directo, sin letra pequeña</h3>
                    <p className="text-blue-100 leading-relaxed">
                      Hablas con técnicos, no con call centers. Lo que se dice, se cumple. Transparencia total en el servicio.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-white/10 p-3 rounded-sm h-fit">
                    <Clock className="h-6 w-6 text-[#E3000F]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Atención el mismo día</h3>
                    <p className="text-blue-100 leading-relaxed">
                      Entendemos la urgencia. Nos esforzamos por atender tu avería en menos de 24 horas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#E3000F] rounded-sm z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/20 rounded-sm z-0"></div>
              <img 
                src="/images/technician_diagnostic.jpg" 
                alt="Técnico realizando diagnóstico de lavavajillas" 
                className="relative z-10 rounded-sm shadow-2xl w-full border-4 border-white/10"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="proceso" className="py-20 bg-white" aria-labelledby="proceso-heading">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#E3000F] font-bold uppercase tracking-wider text-sm mb-2 block">Proceso de Trabajo</span>
            <h2 id="proceso-heading" className="text-3xl md:text-4xl font-black text-[#003B6A] mb-4">Simple. Profesional. Sin sorpresas.</h2>
            <p className="text-gray-600 text-lg">
              Hemos simplificado nuestro proceso para reducir la fricción y solucionar tu problema lo antes posible.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {[
                { step: "1", title: "Contacto", desc: "Llamas o envías el formulario" },
                { step: "2", title: "Evaluación", desc: "Un técnico especializado evalúa el equipo" },
                { step: "3", title: "Presupuesto", desc: "Explicamos avería y coste exacto" },
                { step: "4", title: "Reparación", desc: "Si aceptas, reparamos al momento" },
                { step: "5", title: "Garantía", desc: "Entregamos garantía de 6 meses" }
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center bg-white p-4">
                  <div className="w-12 h-12 bg-[#003B6A] text-white rounded-full flex items-center justify-center font-black text-xl mb-4 shadow-lg border-4 border-white">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16 bg-blue-50 border border-blue-100 p-6 rounded-sm text-center max-w-4xl mx-auto">
            <h3 className="font-bold text-[#003B6A] mb-2 flex items-center justify-center gap-2">
              <Shield className="h-5 w-5" /> Transparencia Total
            </h3>
            <p className="text-gray-700 text-sm">
              Presupuesto sin compromiso tras evaluación. No cobramos desplazamiento si se realiza la reparación. Sin cargos ocultos.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#F2F4F7]" aria-label="Testimonios de clientes">
        <div className="container">
          <h2 className="text-3xl font-black text-[#003B6A] mb-12 text-center">Lo que dicen nuestros clientes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                quote: "Servicio muy profesional. Diagnóstico claro y reparación rápida. Se nota la experiencia.", 
                author: "Cliente en Barcelona",
                stars: 5
              },
              { 
                quote: "Técnico puntual, honesto y muy claro al explicar la avería. Totalmente recomendable.", 
                author: "Cliente Bosch",
                stars: 5
              },
              { 
                quote: "Reparación eficaz y sin sorpresas en el precio. Volveré a llamar sin duda.", 
                author: "Cliente satisfecho",
                stars: 5
              }
            ].map((item, index) => (
              <Card key={index} className="border-none shadow-md">
                <CardContent className="p-8">
                  <div className="flex gap-1 text-[#E3000F] mb-4">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-6 text-lg">"{item.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold">
                      {item.author.charAt(0)}
                    </div>
                    <span className="font-bold text-[#003B6A] text-sm">{item.author}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CTA FINAL */}
      <section id="contacto" className="py-20 bg-white" aria-labelledby="contacto-heading">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 bg-[#003B6A] rounded-sm overflow-hidden shadow-2xl">
            <div className="lg:w-1/2 p-10 md:p-16 text-white flex flex-col justify-center">
              <h2 id="contacto-heading" className="text-3xl md:text-4xl font-black mb-4">¿Tu electrodoméstico Bosch falla?</h2>
              <p className="text-xl text-blue-100 mb-8">Habla ahora con un técnico especializado. Solucionamos tu problema hoy mismo.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-[#E3000F] p-3 rounded-full">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <span className="block text-sm text-blue-200 uppercase tracking-wider">Llamar Ahora</span>
                    <span className="block text-2xl font-bold">93 123 45 67</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <span className="block text-sm text-blue-200 uppercase tracking-wider">Zona de Servicio</span>
                    <span className="block text-lg font-bold">Barcelona y Alrededores</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 pt-8 border-t border-blue-800">
                <p className="text-sm text-blue-300">
                  * Nos pondremos en contacto contigo lo antes posible tras recibir tu solicitud.
                </p>
              </div>
            </div>
            
            <div className="lg:w-1/2 bg-white p-10 md:p-16">
              <h3 className="text-2xl font-bold text-[#003B6A] mb-6">Solicita revisión técnica</h3>       <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre</Label>
                    <Input id="nombre" placeholder="Tu nombre" className="bg-gray-50 border-gray-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input id="telefono" placeholder="Tu teléfono" className="bg-gray-50 border-gray-200" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="electrodomestico">Electrodoméstico Bosch</Label>
                  <Input id="electrodomestico" placeholder="Ej: Lavadora Serie 6" className="bg-gray-50 border-gray-200" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="problema">Breve descripción del problema</Label>
                  <Textarea id="problema" placeholder="¿Qué le ocurre al aparato?" className="bg-gray-50 border-gray-200 min-h-[100px]" />
                </div>
                
                <Button className="w-full bg-[#E3000F] hover:bg-[#c2000d] text-white font-bold py-6 text-lg rounded-sm mt-4">
                  Solicitar Diagnóstico
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
