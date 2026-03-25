import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import SimulateurAides from "@/components/SimulateurAides";
import { homeMetadata } from "@/lib/metadata";

export const metadata: Metadata = homeMetadata;

const TYPES_PAC = [
  {
    titre: "PAC Air-Eau",
    icon: "💧",
    description: "La plus populaire. Chauffe l'eau du circuit de radiateurs ou du plancher chauffant.",
    prix: "10 000 € – 18 000 €",
    cop: "3 à 5",
    aide: "Jusqu'à 65%",
    best: true,
  },
  {
    titre: "PAC Air-Air",
    icon: "💨",
    description: "Climatisation réversible. Idéale pour chauffer et rafraîchir via ventilation.",
    prix: "3 000 € – 8 000 €",
    cop: "3 à 4",
    aide: "Jusqu'à 40%",
    best: false,
  },
  {
    titre: "PAC Géothermique",
    icon: "🌍",
    description: "Puise la chaleur dans le sol. COP très élevé mais installation plus complexe.",
    prix: "15 000 € – 30 000 €",
    cop: "4 à 6",
    aide: "Jusqu'à 65%",
    best: false,
  },
];

const FAQ = [
  {
    q: "Quel est le prix d'une pompe à chaleur air-eau en 2026 ?",
    a: "Le prix d'une PAC air-eau varie de 10 000 € à 18 000 € (fourniture + installation). Pour une maison de 100 m², comptez environ 12 000 à 14 000 €. Avec les aides MaPrimeRénov' et les CEE, le reste à charge peut descendre à 4 000–6 000 € pour les ménages modestes.",
  },
  {
    q: "Quelles aides de l'État pour une PAC en 2026 ?",
    a: "En 2026, plusieurs aides sont cumulables : MaPrimeRénov' (20 à 65% du coût), les Certificats d'Économies d'Énergie (CEE) versés par les fournisseurs d'énergie, la TVA réduite à 5,5% et le bonus sortie fioul/gaz. Le total peut atteindre 10 000 à 14 000 € pour les ménages très modestes.",
  },
  {
    q: "Qu'est-ce qu'un installateur RGE ?",
    a: "RGE (Reconnu Garant de l'Environnement) est une certification qui conditionne l'accès aux aides de l'État. Sans installateur RGE, vous ne pouvez pas bénéficier de MaPrimeRénov'. Nos partenaires sont tous certifiés Qualibat RGE.",
  },
  {
    q: "Combien d'années pour amortir une pompe à chaleur ?",
    a: "En moyenne 5 à 10 ans selon votre chauffage actuel. Un remplacement de fioul par une PAC air-eau génère environ 1 200 à 2 000 €/an d'économies. Avec les aides qui réduisent le reste à charge, le retour sur investissement peut descendre à 5–7 ans.",
  },
];

// JSON-LD FAQ Schema
function FaqSchema({ faq }: { faq: typeof FAQ }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <FaqSchema faq={FAQ} />

      <HeroSection />
      <TrustBar />

      {/* ── Types de PAC ── */}
      <section className="section bg-white" aria-labelledby="types-pac-title">
        <div className="container-main">
          <div className="text-center mb-10">
            <span className="badge bg-brand-100 text-brand-700 mb-3">Choisir sa PAC</span>
            <h2 id="types-pac-title" className="text-3xl md:text-4xl font-black text-slate-900 mb-3">
              Quel type de pompe à chaleur ?
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Chaque technologie correspond à un besoin spécifique. Comparez pour faire le bon choix.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TYPES_PAC.map((pac) => (
              <article
                key={pac.titre}
                className={`card relative flex flex-col gap-4 ${
                  pac.best ? "border-2 border-eco-400 shadow-md shadow-eco-100" : ""
                }`}
              >
                {pac.best && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge bg-eco-500 text-white text-xs font-bold px-4 py-1 shadow-sm">
                      ⭐ Plus populaire
                    </span>
                  </div>
                )}
                <div className="text-4xl">{pac.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{pac.titre}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{pac.description}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { label: "Prix", value: pac.prix },
                    { label: "COP", value: pac.cop },
                    { label: "Aide", value: pac.aide },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-slate-50 rounded-lg p-2">
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{value}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className={`mt-auto ${pac.best ? "btn-eco" : "btn-outline"} text-sm py-2.5`}
                >
                  Devis gratuit
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Simulateur ── */}
      <section className="section bg-gradient-to-b from-slate-50 to-white" aria-labelledby="simulateur-title">
        <div className="container-main">
          <div className="text-center mb-10">
            <span className="badge bg-eco-100 text-eco-700 mb-3">Gratuit & immédiat</span>
            <h2 id="simulateur-title" className="text-3xl md:text-4xl font-black text-slate-900 mb-3">
              Simulateur d&apos;aides MaPrimeRénov&apos; 2026
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Entrez votre surface, votre chauffage actuel et vos revenus.
              Obtenez une estimation personnalisée en 30 secondes.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            {/* LIEN D'AFFILIÉ : remplacez /contact par votre URL d'affilié */}
            <SimulateurAides affiliateUrl="/contact" />
          </div>
        </div>
      </section>

      {/* ── Money Pages CTA ── */}
      <section className="section bg-white" aria-labelledby="guides-title">
        <div className="container-main">
          <h2 id="guides-title" className="text-2xl font-black text-slate-900 mb-6 text-center">
            Nos guides experts
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                href: "/guide-pompe-a-chaleur",
                icon: "📖",
                titre: "Guide ultime 2026",
                desc: "Prix, aides, rentabilité : tout ce que vous devez savoir avant d'installer une PAC.",
                tag: "Guide complet",
                tagColor: "bg-brand-100 text-brand-700",
              },
              {
                href: "/comparatif-pac-air-eau-air-air",
                icon: "⚖️",
                titre: "PAC Air-Eau vs Air-Air",
                desc: "Comparatif détaillé pour économiser jusqu'à 60% sur votre facture. Laquelle choisir ?",
                tag: "Comparatif",
                tagColor: "bg-eco-100 text-eco-700",
              },
              {
                href: "/installateur/ile-de-france",
                icon: "📍",
                titre: "Trouver un installateur RGE",
                desc: "Annuaire d'installateurs certifiés par région. Devis gratuits et sans engagement.",
                tag: "Annuaire RGE",
                tagColor: "bg-orange-100 text-orange-700",
              },
            ].map((g) => (
              <Link key={g.href} href={g.href} className="card group hover:-translate-y-1 transition-transform flex flex-col gap-3">
                <div className="text-3xl">{g.icon}</div>
                <span className={`badge text-xs w-fit ${g.tagColor}`}>{g.tag}</span>
                <h3 className="font-bold text-slate-800 group-hover:text-brand-700 transition-colors">{g.titre}</h3>
                <p className="text-sm text-slate-500 leading-relaxed flex-1">{g.desc}</p>
                <span className="text-brand-600 text-sm font-semibold group-hover:underline">
                  Lire le guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section bg-slate-50" aria-labelledby="faq-title">
        <div className="container-main max-w-3xl">
          <h2 id="faq-title" className="text-3xl font-black text-slate-900 mb-8 text-center">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <details
                key={q}
                className="card group cursor-pointer"
              >
                <summary className="font-semibold text-slate-800 cursor-pointer list-none flex justify-between items-start gap-3 group-open:text-brand-700">
                  {q}
                  <span className="text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0 mt-0.5 text-xl leading-none">
                    ↓
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Final ── */}
      <section className="section bg-gradient-to-r from-brand-600 to-brand-700" aria-labelledby="cta-final-title">
        <div className="container-main text-center text-white space-y-5">
          <h2 id="cta-final-title" className="text-3xl md:text-4xl font-black">
            Prêt à passer à la pompe à chaleur ?
          </h2>
          <p className="text-brand-200 max-w-xl mx-auto text-lg">
            Recevez 3 devis d'installateurs RGE près de chez vous et profitez
            des aides 2026 avant qu'elles évoluent.
          </p>
          <Link href="/contact" className="inline-flex btn-eco text-lg px-10 py-4 rounded-2xl shadow-lg shadow-brand-900/40">
            <span>📋</span> Recevoir mon devis gratuit maintenant
          </Link>
          <p className="text-brand-300 text-sm">Sans engagement · Réponse sous 48h · 100% gratuit</p>
        </div>
      </section>
    </>
  );
}
