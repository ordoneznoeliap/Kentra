import { ShoppingCart, Package, Wrench, User, Phone, Mail } from "lucide-react";
import workshopImg from "@/assets/workshop.jpg";

const departments = [
  {
    icon: ShoppingCart,
    title: "Oficina de Ventas",
    desc: "Asesoramiento personalizado para encontrar el equipo ideal según tu necesidad. Financiación en pesos y dólares.",
    people: [
      { name: "Martín López", role: "Jefe de Ventas", phone: "+54 2302 55-7598" },
      { name: "Carolina Ruiz", role: "Asesora Comercial", phone: "+54 2302 55-7598" },
    ],
  },
  {
    icon: Package,
    title: "Repuestos",
    desc: "Stock permanente de repuestos originales LiuGong. Envíos a todo el país con entrega rápida.",
    people: [
      { name: "Juan Pablo Fauret", role: "Gerente de Repuestos", phone: "+54 2302 55-7598" },
      { name: "Laura Gómez", role: "Asistente de Logística", phone: "+54 2302 55-7598" },
    ],
  },
  {
    icon: Wrench,
    title: "Postventa & Taller",
    desc: "Taller equipado con herramientas de última generación y técnicos certificados por LiuGong. Service preventivo y correctivo.",
    people: [
      { name: "Ricardo Sánchez", role: "Jefe de Taller", phone: "+54 2302 55-7598" },
      { name: "Pablo Martínez", role: "Técnico Senior", phone: "+54 2302 55-7598" },
    ],
  },
];

const DepartmentsSection = () => (
  <>
    {/* Ventas */}
    <section id="ventas" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
            Nuestros Departamentos
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            SERVICIO INTEGRAL
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tres pilares que garantizan una experiencia completa: desde la compra
            hasta el mantenimiento de tu equipo.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {departments.map((dept) => (
            <div
              key={dept.title}
              className="bg-card border border-border rounded-lg p-8 hover:shadow-lg hover:border-primary/30 transition-all"
            >
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-5">
                <dept.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-3">
                {dept.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {dept.desc}
              </p>
              <div className="space-y-4">
                {dept.people.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-start gap-3 p-3 rounded-md bg-muted/50"
                  >
                    <User className="text-primary mt-0.5 shrink-0" size={18} />
                    <div>
                      <p className="font-semibold text-sm text-foreground">{p.name}</p>
                      <p className="text-muted-foreground text-xs">{p.role}</p>
                      <a
                        href={`tel:${p.phone.replace(/\s|-/g, "")}`}
                        className="text-primary text-xs hover:underline flex items-center gap-1 mt-1"
                      >
                        <Phone size={12} />
                        {p.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Repuestos anchor */}
    <div id="repuestos" className="scroll-mt-20" />

    {/* Postventa / Taller visual */}
    <section id="postventa" className="relative py-24 overflow-hidden">
      <img
        src={workshopImg}
        alt="Taller Kentra"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-secondary/90" />
      <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl">
        <h2 className="font-display text-4xl md:text-5xl text-secondary-foreground mb-6">
          TALLER PROPIO CON TECNOLOGÍA DE PUNTA
        </h2>
        <p className="text-secondary-foreground/70 text-lg leading-relaxed mb-8">
          Nuestro equipo de técnicos certificados por LiuGong realiza diagnóstico
          computarizado, reparaciones mayores y menores, y mantenimiento
          preventivo para maximizar la vida útil de tus equipos.
        </p>
        <a
          href="#contacto"
          className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold hover:brightness-110 transition text-lg"
        >
          Solicitar turno de taller
        </a>
      </div>
    </section>
  </>
);

export default DepartmentsSection;
