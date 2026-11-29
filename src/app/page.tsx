import Image from "next/image";
import ClinicCard from "./components/ClinicCard";
import ContactForm from "./components/ContactForm";
import FaqSection from "./components/FaqSection";
import ServicesSection from "./components/ServicesSection";
import SiteNav from "./components/SiteNav";
import { faqGroups } from "./faq";
import { services } from "./services";

const focusAreas = [
  "Emotional wellness & stress relief",
  "Sleep disturbances",
  "Chronic & musculoskeletal pain",
  "Hormonal imbalances",
  "Nervous system regulation",
  "Endocrine system support",
];

const clinics = [
  {
    name: "Coral Cove Wellness Center",
    street: "26 Ramsgate Lane",
    city: "Halifax",
    province: "NS",
    phone: "902-420-0033",
    details:
      "Located at Coral Cove Wellness Center, minutes from the main Coral Clinic in Spryfield.",
    href: "https://coral.janeapp.com/#/staff_member/9",
  },
  {
    name: "The Lifehouse",
    street: "1387 Hammonds Plains Road",
    city: "Hammonds Plains",
    province: "NS",
    phone: "902-446-4030",
    details: "Located in Hammonds Plains, minutes from Bedford, Tantallon, and Lower Sackville.",
    href: "https://thelifehousehammondsplains.janeapp.com/#/staff_member/11",
  },
];

const siteUrl = "https://corilucas.ca";
const ids = {
  website: `${siteUrl}/#website`,
  webpage: `${siteUrl}/#webpage`,
  faq: `${siteUrl}/#faq`,
  person: `${siteUrl}/#cori-lucas`,
  practice: `${siteUrl}/#practice`,
  coralCove: `${siteUrl}/#coral-cove`,
  lifehouse: `${siteUrl}/#the-lifehouse`,
};

const areasServed = ["Halifax", "Hammonds Plains", "Bedford", "Tantallon", "Lower Sackville"];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: siteUrl,
      name: "Cori Lucas R.Ac",
      inLanguage: "en-CA",
      publisher: { "@id": ids.practice },
    },
    {
      "@type": "WebPage",
      "@id": ids.webpage,
      url: siteUrl,
      name: "Cori Lucas R.Ac | Acupuncture in Halifax & Hammonds Plains, NS",
      inLanguage: "en-CA",
      isPartOf: { "@id": ids.website },
      hasPart: { "@id": ids.faq },
      about: { "@id": ids.practice },
      primaryImageOfPage: `${siteUrl}/images/cori.png`,
    },
    {
      "@type": "Person",
      "@id": ids.person,
      name: "Cori Lucas",
      jobTitle: "Registered Acupuncturist",
      url: siteUrl,
      image: `${siteUrl}/images/cori.png`,
      description:
        "Registered Acupuncturist holding a 2200-hour certification from the College of Acupuncture and Traditional Chinese Medicine in Bedford, Nova Scotia, and a member of ATCMANS.",
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Acupuncture & Traditional Chinese Medicine Association of Nova Scotia",
          alternateName: "ATCMANS",
        },
      },
      knowsAbout: [
        "Acupuncture",
        "Traditional Chinese Medicine",
        "Gua Sha",
        "Fire Cupping",
        "Acupressure",
        "Tuina Massage",
      ],
      worksFor: [{ "@id": ids.practice }, { "@id": ids.coralCove }, { "@id": ids.lifehouse }],
    },
    {
      "@type": "MedicalBusiness",
      "@id": ids.practice,
      name: "Cori Lucas R.Ac",
      description:
        "Acupuncture and Traditional Chinese Medicine practice of Cori Lucas, Registered Acupuncturist, serving Halifax and Hammonds Plains, Nova Scotia.",
      url: siteUrl,
      image: `${siteUrl}/images/logo.png`,
      founder: { "@id": ids.person },
      employee: { "@id": ids.person },
      location: [{ "@id": ids.coralCove }, { "@id": ids.lifehouse }],
      areaServed: areasServed.map((name) => ({ "@type": "City", name })),
      availableService: services.map((service) => ({
        "@type": "MedicalTherapy",
        name: service.name,
        description: service.description,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": ids.faq,
      url: `${siteUrl}/#faq`,
      isPartOf: { "@id": ids.webpage },
      inLanguage: "en-CA",
      mainEntity: faqGroups.flatMap((group) =>
        group.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      ),
    },
    ...[
      { id: ids.coralCove, clinic: clinics[0], telephone: "+1-902-420-0033" },
      { id: ids.lifehouse, clinic: clinics[1], telephone: "+1-902-446-4030" },
    ].map(({ id, clinic, telephone }) => ({
      "@type": "MedicalBusiness",
      "@id": id,
      name: clinic.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: clinic.street,
        addressLocality: clinic.city,
        addressRegion: clinic.province,
        addressCountry: "CA",
      },
      telephone: telephone,
      url: clinic.href,
      employee: { "@id": ids.person },
    })),
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so no string in the data can close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="min-h-screen">
        <SiteNav />

        <main id="main-content">
          {/* Hero */}
          <header className="relative overflow-hidden bg-[#7d9e83] px-6 py-20 text-white">
            <Image
              src="/images/leaf-drop.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[#3f5a45]/90" />
            <div className="relative mx-auto max-w-5xl">
              <p className="mb-2 text-sm tracking-widest text-sage-light uppercase">
                Registered Acupuncturist · ATCMANS
              </p>
              <h1 className="mb-3 text-5xl font-normal">Cori Lucas R.Ac</h1>
              <p className="mb-8 text-xl text-white/90">
                Acupuncture in Halifax and Hammonds Plains, Nova Scotia
              </p>
              <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:gap-16">
                <div className="shrink-0">
                  <Image
                    src="/images/cori.png"
                    alt="Portrait of Cori Lucas, Registered Acupuncturist"
                    width={260}
                    height={260}
                    className="w-48 rounded-xl object-cover object-top md:w-64"
                    priority
                  />
                </div>
                <div>
                  <p className="mb-10 max-w-xl text-xl leading-relaxed text-white/90">
                    Holistic acupuncture and Traditional Chinese Medicine — Supporting your
                    body&apos;s natural ability to heal, restore balance, and maintain long-term
                    wellness.
                  </p>
                  <a
                    href="#booking"
                    className="inline-block rounded-full bg-white px-8 py-3 font-medium text-sage transition-colors hover:bg-sage-light"
                    aria-label="Book an appointment with Cori Lucas"
                  >
                    Book an Appointment
                  </a>
                </div>
              </div>
            </div>
          </header>

          {/* About */}
          <section id="about" aria-labelledby="about-heading" className="bg-background px-6 py-24">
            <div className="mx-auto max-w-5xl">
              <h2 id="about-heading" className="mb-10 text-3xl font-bold text-sage-dark">
                About
              </h2>
              <div className="grid items-start gap-12 md:grid-cols-2">
                <div className="space-y-5 text-[1.05rem] leading-relaxed text-foreground/80">
                  <p>
                    Cori Lucas is a Registered Acupuncturist holding a 2200-hour certification from
                    the College of Acupuncture and Traditional Chinese Medicine in Bedford, Nova
                    Scotia, and is a member of the Acupuncture &amp; Traditional Chinese Medicine
                    Association of Nova Scotia (ATCMANS).
                  </p>
                  <p>
                    Her journey into Traditional Chinese Medicine began through her own
                    transformative healing experiences with acupuncture — experiences that continue
                    to shape her deeply patient-centred approach. Cori&apos;s practice is grounded
                    in the belief that each person is a complete energetic and physical being.
                  </p>
                  <p>
                    Rather than addressing symptoms in isolation, she works to identify and treat
                    the root causes of imbalance, supporting the body&apos;s innate capacity to heal
                    and restore equilibrium. She also guides clients through home care practices to
                    extend the benefits of treatment between sessions.
                  </p>
                </div>
                <aside aria-label="Areas of focus" className="rounded-2xl bg-sage-light p-8">
                  <h3
                    id="focus-areas-heading"
                    className="mb-5 text-sm font-medium tracking-widest text-sage-dark uppercase"
                  >
                    Areas of Focus
                  </h3>
                  <ul aria-labelledby="focus-areas-heading" className="space-y-3">
                    {focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-3 text-foreground/75">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                        />
                        {area}
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </div>
          </section>

          <ServicesSection services={services} />

          {/* Booking */}
          <section
            id="booking"
            aria-labelledby="booking-heading"
            className="bg-background px-6 py-24"
          >
            <div className="mx-auto max-w-5xl">
              <h2 id="booking-heading" className="mb-3 text-3xl font-bold text-sage-dark">
                Book an Appointment
              </h2>
              <p className="mb-2 text-foreground/70">
                Cori practices at two locations. Select a clinic to book online through Jane.
              </p>
              <p className="mb-10 text-sm text-foreground/70">
                Receipts provided for insurance claims.
              </p>
              <ul className="grid list-none gap-6 sm:grid-cols-2" role="list">
                {clinics.map((clinic) => (
                  <li key={clinic.name}>
                    <ClinicCard clinic={clinic} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <FaqSection groups={faqGroups} />

          {/* Contact */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="bg-sage-light px-6 py-24"
          >
            <div className="mx-auto max-w-5xl">
              <h2 id="contact-heading" className="mb-3 text-3xl font-bold text-sage-dark">
                Get in Touch
              </h2>
              <p className="mb-10 max-w-2xl text-foreground/70">
                Have a question before booking, or want to share how acupuncture has helped you?
                Send Cori a message below. Testimonials are always welcome and may be featured on
                this site with your permission.
              </p>
              <div className="max-w-2xl">
                <ContactForm />
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer
          role="contentinfo"
          className="bg-[#cad2c5] px-6 py-8 text-center text-sm text-foreground/75"
        >
          <p>© {new Date().getFullYear()} Cori Lucas · Registered Acupuncturist · ATCMANS</p>
        </footer>
      </div>
    </>
  );
}
