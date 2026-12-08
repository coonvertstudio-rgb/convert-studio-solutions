import { ImageOff } from "lucide-react";
import type { SalonServiceCard } from "../lib/salon-config";

type ServiceGridProps = {
  /** Six to eight portfolio cards; repeated service categories are allowed. */
  services: readonly SalonServiceCard[];
  onRequestBooking: (serviceId: string) => void;
};

export function ServiceGrid({ services, onRequestBooking }: ServiceGridProps) {
  if (services.length < 6 || services.length > 8) {
    throw new Error(`ServiceGrid requires 6–8 portfolio cards; received ${services.length}.`);
  }

  return (
    <section id="servicos" className="bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <header className="mb-9 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-primary">
            Serviços e trabalhos
          </p>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">
            Um pouco do que fazemos.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Explore alguns trabalhos do salão e solicite seu horário pelo WhatsApp.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-3xl bg-card shadow-sm"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                {service.imageSrc ? (
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground"
                    role="img"
                    aria-label={`Imagem pendente: ${service.imageAlt}`}
                  >
                    <ImageOff className="h-8 w-8" aria-hidden="true" />
                    <span className="text-xs">Imagem a inserir</span>
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl leading-tight">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => onRequestBooking(service.id)}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-primary px-4 py-2.5 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {service.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
