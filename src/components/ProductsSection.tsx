import excavatorImg from "@/assets/excavator.webp";
import graderImg from "@/assets/grader.webp";
import loaderImg from "@/assets/loader.webp";

const products = [
  {
    name: "Excavadoras",
    desc: "Potencia y precisión para movimientos de tierra de cualquier envergadura.",
    img: excavatorImg,
  },
  {
    name: "Motoniveladoras",
    desc: "Nivelación de caminos y terrenos con la mayor eficiencia operativa.",
    img: graderImg,
  },
  {
    name: "Palas Cargadoras",
    desc: "Capacidad de carga y versatilidad para obra, cantera y campo.",
    img: loaderImg,
  },
];

const ProductsSection = () => (
  <section id="productos" className="py-24 section-dark">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
          Línea LiuGong
        </p>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          EQUIPOS DE PRIMERA LÍNEA
        </h2>
        <p className="text-section-dark-foreground/70 max-w-xl mx-auto">
          Representamos la línea completa de maquinaria LiuGong: excavadoras,
          palas cargadoras, motoniveladoras, retroexcavadoras, compactadoras y
          autoelevadores.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {products.map((p) => (
          <div
            key={p.name}
            className="group bg-secondary rounded-lg overflow-hidden border border-secondary-foreground/10 hover:border-primary/40 transition-all"
          >
            <div className="aspect-square overflow-hidden bg-muted flex items-center justify-center p-4">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl text-secondary-foreground mb-2">
                {p.name}
              </h3>
              <p className="text-secondary-foreground/60 text-sm">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center mt-12 text-secondary-foreground/50 text-sm">
        También: retroexcavadoras · compactadoras · autoelevadores · mini palas
      </p>
    </div>
  </section>
);

export default ProductsSection;
