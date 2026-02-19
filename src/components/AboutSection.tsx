import { Shield, Award, Wrench } from "lucide-react";

const stats = [
  { icon: Shield, value: "10+", label: "Años de experiencia" },
  { icon: Award, value: "100%", label: "Repuestos originales" },
  { icon: Wrench, value: "500+", label: "Equipos vendidos" },
];

const AboutSection = () => (
  <section id="nosotros" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
          Sobre Nosotros
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
          SU SOCIO EN MAQUINARIA PESADA
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          <strong>Kentra S.A.S.</strong> es concesionario oficial de{" "}
          <strong>LiuGong</strong> en General Pico, La Pampa. Ofrecemos soluciones
          integrales en maquinaria vial y agrícola: venta de equipos nuevos,
          repuestos originales y servicio de postventa con taller propio.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors"
          >
            <s.icon className="mx-auto mb-4 text-primary" size={36} />
            <p className="font-display text-4xl text-foreground mb-1">{s.value}</p>
            <p className="text-muted-foreground text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
