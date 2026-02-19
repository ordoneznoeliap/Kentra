import liugongLogo from "@/assets/liugong-logo.webp";

const Footer = () => (
  <footer className="section-dark py-12 border-t border-primary/10">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src={liugongLogo} alt="LiuGong" className="h-7 opacity-80" />
          <div>
            <p className="font-display text-2xl text-primary tracking-wider">KENTRA</p>
            <p className="text-section-dark-foreground/50 text-sm mt-1">
              Concesionario Oficial LiuGong · General Pico, La Pampa
            </p>
          </div>
        </div>
        <p className="text-section-dark-foreground/40 text-xs">
          © {new Date().getFullYear()} Kentra S.A.S. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
