import type { Service } from "../services";

export default function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-sage-light px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 id="services-heading" className="mb-10 text-3xl font-bold text-sage-dark">
          Services
        </h2>
        <ul className="grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {services.map((service) => (
            <li key={service.name}>
              <article className="h-full rounded-2xl bg-background p-7 shadow-sm">
                <h3 className="mb-3 text-lg font-medium">{service.name}</h3>
                <p className="text-sm leading-relaxed text-foreground/70">{service.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
