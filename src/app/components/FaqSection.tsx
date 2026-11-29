import type { FaqGroup } from "../faq";

export default function FaqSection({ groups }: { groups: FaqGroup[] }) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border bg-background px-6 py-24"
    >
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-heading" className="mb-10 text-3xl font-bold text-sage-dark">
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-10">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="mb-3 text-sm tracking-widest text-sage-dark uppercase">
                {group.heading}
              </h3>
              <div className="border-t border-border">
                {group.items.map((item) => (
                  <details key={item.question} name="faq" className="group border-b border-border">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-dark [&::-webkit-details-marker]:hidden">
                      <span className="text-lg font-medium">{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="text-2xl leading-none text-sage-dark transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="pr-8 pb-5 leading-relaxed text-foreground/75">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
