import { MapPin, Phone, Clock } from "lucide-react";

const ContactSection = () => (
  <section id="contacto" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
          Contacto
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
          ESTAMOS PARA AYUDARTE
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Info */}
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
              <MapPin className="text-primary" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Dirección</h4>
              <p className="text-muted-foreground text-sm">
                C. 201 Nro. 2269 (Ruta 1)<br />
                L6360 General Pico, La Pampa, Argentina
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
              <Phone className="text-primary" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Teléfono</h4>
              <a
                href="tel:+542302557598"
                className="text-primary hover:underline text-sm"
              >
                +54 2302 55-7598
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
              <Clock className="text-primary" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Horario</h4>
              <p className="text-muted-foreground text-sm">
                Lunes a Viernes: 8:00 – 18:00 hs
              </p>
            </div>
          </div>

          <a
            href="https://maps.app.goo.gl/pTF9RQxgw6r8uhSm9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:brightness-110 transition"
          >
            <MapPin size={16} />
            Abrir en Google Maps
          </a>
        </div>

        {/* Map embed */}
        <div className="rounded-lg overflow-hidden border border-border shadow-lg aspect-video">
          <iframe
            title="Ubicación Kentra S.A.S."
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.0!2d-63.75!3d-35.66!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDM5JzM2LjAiUyA2M8KwNDUnMDAuMCJX!5e0!3m2!1ses!2sar!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
