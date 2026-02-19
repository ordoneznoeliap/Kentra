import heroImg from "@/assets/hero-machinery.webp";
import { ArrowDown } from "lucide-react";

const HeroSection = () => (
  <section
    id="inicio"
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    {/* Background image */}
    <img
      src={heroImg}
      alt="Línea completa LiuGong"
      className="absolute inset-0 w-full h-full object-cover"
    />
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40" />

    <div className="relative z-10 container mx-auto px-4 py-32 text-center md:text-left max-w-4xl">
      <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4 animate-fade-in-up">
        Concesionario Oficial LiuGong
      </p>
      <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-secondary-foreground leading-none mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
        POTENCIA Y{" "}
        <span className="text-gradient">CONFIANZA</span>
        <br />
        EN CADA OBRA
      </h1>
      <p className="text-secondary-foreground/70 text-lg md:text-xl max-w-2xl mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
        Venta, repuestos y servicio técnico de maquinaria vial y agrícola.
        Más de una década acompañando el crecimiento de La Pampa y la región.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <a
          href="#productos"
          className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold hover:brightness-110 transition text-lg"
        >
          Ver Equipos
        </a>
        <a
          href="#contacto"
          className="inline-flex items-center justify-center border-2 border-secondary-foreground/30 text-secondary-foreground px-8 py-3 rounded-md font-semibold hover:border-primary hover:text-primary transition text-lg"
        >
          Contactanos
        </a>
      </div>
    </div>

    <a
      href="#nosotros"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-secondary-foreground/50 hover:text-primary transition animate-bounce"
    >
      <ArrowDown size={28} />
    </a>
  </section>
);

export default HeroSection;
