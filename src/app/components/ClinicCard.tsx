export type Clinic = {
  name: string;
  street: string;
  city: string;
  province: string;
  phone: string;
  details: string;
  href: string;
};

export default function ClinicCard({ clinic }: { clinic: Clinic }) {
  return (
    <article
      className="flex h-full flex-col gap-4 rounded-2xl border border-border p-8"
      aria-label={clinic.name}
    >
      <div>
        <h3 className="text-xl font-medium">{clinic.name}</h3>
        <address className="mt-1 text-base text-sage-dark not-italic">
          {clinic.street}
          <br />
          {clinic.city}, {clinic.province}
        </address>
      </div>
      <p className="text-sm leading-relaxed text-foreground/70">{clinic.details}</p>
      <a
        href={clinic.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Book an appointment with Cori Lucas at ${clinic.name}`}
        className="mt-auto inline-block rounded-full border border-white/20 bg-sage px-6 py-4 text-center text-lg font-bold text-white transition-colors hover:bg-sage-dark"
      >
        Book Now
      </a>
      <p className="text-center text-sm text-foreground/70">
        or call{" "}
        <a
          href={`tel:+1${clinic.phone.replace(/-/g, "")}`}
          aria-label={`Call ${clinic.name} at ${clinic.phone}`}
          className="font-medium text-sage-dark hover:underline"
        >
          {clinic.phone}
        </a>
      </p>
    </article>
  );
}
