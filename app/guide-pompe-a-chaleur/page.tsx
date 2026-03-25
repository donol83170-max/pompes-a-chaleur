import type { Metadata } from "next";
import Link from "next/link";
import SimulateurAides from "@/components/SimulateurAides";
import { guideMetadata } from "@/lib/metadata";

export const metadata: Metadata = guideMetadata;

// JSON-LD Article Schema
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Pompe à chaleur en 2026 : Prix, Aides et Rentabilité – Guide Complet",
  description:
    "Guide complet sur les pompes à chaleur en 2026 : prix, aides MaPrimeRénov', CEE, TVA 5,5% et retour sur investissement.",
  author: { "@type": "Organization", name: "PAC France" },
  publisher: {
    "@type": "Organization",
    name: "PAC France",
    logo: { "@type": "ImageObject", url: "https://pompe-a-chaleur-france.fr/logo.png" },
  },
  datePublished: "2026-01-15",
  dateModified: "2026-03-01",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://pompe-a-chaleur-france.fr/guide-pompe-a-chaleur" },
};

const SOMMAIRE = [
  { id: "qu-est-ce-que-pac", label: "1. Qu'est-ce qu'une pompe à chaleur ?" },
  { id: "prix-pac-2026",     label: "2. Prix PAC en 2026 : la grille complète" },
  { id: "aides-etat-2026",   label: "3. Aides de l'État 2026" },
  { id: "comment-choisir",   label: "4. Comment choisir sa PAC ?" },
  { id: "rentabilite",       label: "5. Rentabilité et retour sur investissement" },
  { id: "demarches",         label: "6. Les démarches étape par étape" },
  { id: "simulateur",        label: "7. Simulez vos aides" },
];

export default function GuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Hero article */}
      <div className="bg-gradient-to-br from-brand-950 to-brand-800 text-white py-14 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="flex items-center gap-2 text-brand-300 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span>Guide Pompe à Chaleur</span>
          </div>
          <span className="badge bg-eco-500/20 text-eco-300 border border-eco-500/30 mb-4">
            Mis à jour mars 2026
          </span>
          <h1 className="text-3xl md:text-5xl font-black leading-tight mb-4">
            Pompe à chaleur en 2026 :<br />
            <span className="text-eco-400">Prix, Aides et Rentabilité</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Le guide complet pour comprendre, choisir et financer votre PAC.
            Aides à jour, prix réels du marché, conseils d'experts.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="bg-white/10 rounded-full px-3 py-1">⏱ 8 min de lecture</span>
            <span className="bg-white/10 rounded-full px-3 py-1">📊 Données 2026</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✍ Expert PAC</span>
          </div>
        </div>
      </div>

      <div className="container-main max-w-4xl py-10 md:py-16">
        <div className="grid lg:grid-cols-[1fr_280px] gap-10 items-start">
          {/* Contenu principal */}
          <article className="space-y-10 prose-custom">
            {/* Sommaire */}
            <nav aria-label="Sommaire de l'article" className="bg-brand-50 border border-brand-200 rounded-2xl p-5">
              <p className="font-bold text-brand-800 mb-3 text-sm uppercase tracking-wide">📋 Sommaire</p>
              <ol className="space-y-1.5">
                {SOMMAIRE.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-brand-700 hover:text-brand-900 text-sm hover:underline transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Section 1 */}
            <section id="qu-est-ce-que-pac" className="scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                1. Qu&apos;est-ce qu&apos;une pompe à chaleur ?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Une pompe à chaleur (PAC) est un système de chauffage qui prélève les calories présentes
                dans l&apos;air, l&apos;eau ou le sol pour les transférer vers votre logement. Contrairement
                à un radiateur électrique classique, elle ne <em>crée</em> pas de chaleur : elle la
                <strong> déplace</strong>, ce qui explique son excellente efficacité énergétique.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 my-6">
                {[
                  { titre: "COP moyen", valeur: "3 à 5", desc: "Pour 1 kWh consommé, 3 à 5 kWh de chaleur produits" },
                  { titre: "Durée de vie", valeur: "15 à 20 ans", desc: "Avec entretien annuel obligatoire" },
                  { titre: "Émissions CO₂", valeur: "-70%", desc: "vs chauffage fioul" },
                ].map((s) => (
                  <div key={s.titre} className="bg-eco-50 border border-eco-200 rounded-xl p-4 text-center">
                    <p className="text-2xl font-black text-eco-700">{s.valeur}</p>
                    <p className="font-semibold text-slate-700 text-sm">{s.titre}</p>
                    <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2 */}
            <section id="prix-pac-2026" className="scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                2. Prix pompe à chaleur en 2026 : la grille complète
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Le prix d&apos;une pompe à chaleur <strong>air-eau</strong> — la plus répandue pour
                remplacer une chaudière — se situe entre 10 000 € et 18 000 € tout compris (matériel + installation).
                Ce tarif varie selon la puissance, la marque et la configuration de votre logement.
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200 my-6">
                <table className="w-full text-sm">
                  <thead className="bg-brand-600 text-white">
                    <tr>
                      <th className="text-left p-3 font-semibold">Type de PAC</th>
                      <th className="text-center p-3 font-semibold">Prix moyen</th>
                      <th className="text-center p-3 font-semibold">Surface idéale</th>
                      <th className="text-center p-3 font-semibold">Aides max.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      ["PAC Air-Eau (mono-split)", "10 000 – 14 000 €", "60 – 120 m²", "65%"],
                      ["PAC Air-Eau (bi-split)", "14 000 – 18 000 €", "100 – 200 m²", "65%"],
                      ["PAC Air-Air (réversible)", "3 000 – 8 000 €",  "30 – 100 m²", "40%"],
                      ["PAC Géothermique",         "18 000 – 30 000 €", "100 – 400 m²", "65%"],
                    ].map(([type, prix, surface, aide], i) => (
                      <tr key={type} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="p-3 font-medium text-slate-800">{type}</td>
                        <td className="p-3 text-center font-bold text-slate-800">{prix}</td>
                        <td className="p-3 text-center text-slate-500">{surface}</td>
                        <td className="p-3 text-center">
                          <span className="badge bg-eco-100 text-eco-700 text-xs">{aide}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-400">
                * Prix indicatifs TTC, main d'œuvre comprise. Hors aides de l'État. Source : marché 2026.
              </p>
            </section>

            {/* Section 3 */}
            <section id="aides-etat-2026" className="scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                3. Aides de l&apos;État pour une PAC en 2026
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                En 2026, les aides pour les pompes à chaleur restent très attractives. Elles peuvent être
                <strong> cumulées</strong> pour réduire significativement votre reste à charge.
              </p>

              <div className="space-y-4">
                {[
                  {
                    titre: "MaPrimeRénov' (ANAH)",
                    icon: "🏛️",
                    color: "brand",
                    desc: "La principale aide de l'État, versée directement sur votre compte bancaire après travaux. Le taux dépend de vos revenus : de 20% (ménages aisés) à 65% (ménages très modestes). Plafond de travaux : 20 000 €.",
                    points: ["Condition : installateur RGE obligatoire", "Cumulable avec CEE et éco-PTZ", "Demande sur maprimerenov.gouv.fr"],
                  },
                  {
                    titre: "Certificats d'Économies d'Énergie (CEE)",
                    icon: "⚡",
                    color: "eco",
                    desc: "Primes versées par les fournisseurs d'énergie (EDF, Engie, TotalEnergies...). Montant variable selon l'offre choisie : de 600 € à 2 500 €. Votre installateur peut souvent les avancer.",
                    points: ["Pas de condition de revenus", "Cumulable avec MaPrimeRénov'", "L'installateur gère souvent la demande"],
                  },
                  {
                    titre: "TVA à 5,5%",
                    icon: "📄",
                    color: "slate",
                    desc: "Taux réduit applicable sur la fourniture et la pose d'une PAC (vs 20% normalement). Sur un chantier à 12 000 €, le gain est de 1 740 €. Automatique si l'installateur est RGE.",
                    points: ["Appliquée directement sur la facture", "Gain moyen de 1 200 – 2 200 €", "Aucune démarche supplémentaire"],
                  },
                  {
                    titre: "Bonus sortie fioul / gaz 2026",
                    icon: "🎯",
                    color: "orange",
                    desc: "Aide exceptionnelle de 1 500 € pour encourager l'abandon des énergies fossiles. Accessible aux ménages modestes et intermédiaires qui remplacent une chaudière fioul ou gaz.",
                    points: ["Uniquement remplacement fioul/gaz", "Cumulable avec MaPrimeRénov'", "Valable sur l'année 2026"],
                  },
                ].map((aide) => (
                  <div key={aide.titre} className={`card border-l-4 border-${aide.color}-400`}>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl flex-shrink-0">{aide.icon}</span>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-800 mb-1">{aide.titre}</h3>
                        <p className="text-sm text-slate-600 mb-3">{aide.desc}</p>
                        <ul className="space-y-1">
                          {aide.points.map((p) => (
                            <li key={p} className="text-xs text-slate-500 flex items-start gap-1.5">
                              <span className="text-eco-500 mt-0.5">✓</span> {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4 */}
            <section id="comment-choisir" className="scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                4. Comment choisir sa pompe à chaleur ?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Le choix dépend de plusieurs critères : votre système de distribution de chaleur existant,
                votre budget, la superficie de votre logement et vos besoins en eau chaude sanitaire.
              </p>
              <div className="bg-brand-50 border border-brand-200 rounded-xl p-5 space-y-3">
                <p className="font-semibold text-brand-800">Arbre de décision simplifié :</p>
                {[
                  { cond: "Vous avez des radiateurs ou un plancher chauffant → PAC Air-Eau", icon: "→" },
                  { cond: "Vous voulez chauffer ET rafraîchir, sans réseau hydraulique → PAC Air-Air", icon: "→" },
                  { cond: "Grand terrain, logement très bien isolé → PAC Géothermique", icon: "→" },
                ].map((d) => (
                  <div key={d.cond} className="flex items-start gap-2 text-sm text-brand-700">
                    <span className="flex-shrink-0 font-bold">{d.icon}</span>
                    <span>{d.cond}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5 */}
            <section id="rentabilite" className="scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                5. Rentabilité : combien allez-vous économiser ?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Une PAC air-eau remplaçant une chaudière fioul peut générer{" "}
                <strong>1 200 à 2 000 €/an d'économies</strong> pour une maison de 100 m².
                Sur 15 ans (durée de vie), c'est 18 000 à 30 000 € d'économies.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-800 text-white">
                    <tr>
                      <th className="text-left p-3">Chauffage remplacé</th>
                      <th className="text-center p-3">Économie / an</th>
                      <th className="text-center p-3">Réduction CO₂</th>
                      <th className="text-center p-3">ROI estimé</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      ["Fioul",        "1 500 – 2 000 €", "-75%", "5 – 7 ans"],
                      ["Gaz naturel",  "800 – 1 400 €",   "-60%", "7 – 10 ans"],
                      ["Électrique",   "400 – 900 €",     "-40%", "8 – 12 ans"],
                    ].map(([type, eco, co2, roi], i) => (
                      <tr key={type} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="p-3 font-medium">{type}</td>
                        <td className="p-3 text-center font-bold text-eco-700">{eco}</td>
                        <td className="p-3 text-center text-eco-600">{co2}</td>
                        <td className="p-3 text-center text-brand-700 font-semibold">{roi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 6 */}
            <section id="demarches" className="scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                6. Les démarches étape par étape
              </h2>
              <ol className="space-y-4">
                {[
                  { n: "01", titre: "Simulez vos aides", desc: "Utilisez notre simulateur pour estimer vos droits MaPrimeRénov' en 30 secondes." },
                  { n: "02", titre: "Obtenez 3 devis RGE", desc: "Comparez les offres d'installateurs certifiés dans votre région. C'est gratuit et sans engagement." },
                  { n: "03", titre: "Déposez votre dossier", desc: "Votre installateur vous guide pour la demande MaPrimeRénov' sur maprimerenov.gouv.fr." },
                  { n: "04", titre: "Travaux et versement", desc: "Après installation, l'aide est versée directement sur votre compte bancaire sous 3 à 6 semaines." },
                ].map((step) => (
                  <li key={step.n} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center font-black text-sm flex-shrink-0">
                      {step.n}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{step.titre}</p>
                      <p className="text-sm text-slate-500">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 7 – Simulateur */}
            <section id="simulateur" className="scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6">
                7. Simulez vos aides personnalisées
              </h2>
              <SimulateurAides affiliateUrl="/contact" />
            </section>
          </article>

          {/* Sidebar sticky */}
          <aside className="hidden lg:block space-y-4 sticky top-24">
            <div className="card bg-eco-50 border-eco-200 text-center space-y-3">
              <div className="text-4xl">📋</div>
              <h3 className="font-bold text-slate-800">Devis gratuit</h3>
              <p className="text-sm text-slate-500">3 installateurs RGE près de chez vous</p>
              <Link href="/contact" className="btn-eco w-full text-sm">
                Recevoir mon devis
              </Link>
              <p className="text-xs text-slate-400">Sans engagement · 48h</p>
            </div>

            <div className="card space-y-2">
              <p className="font-semibold text-slate-700 text-sm">À lire aussi</p>
              {[
                { href: "/comparatif-pac-air-eau-air-air", label: "PAC Air-Eau vs Air-Air" },
                { href: "/installateur/ile-de-france", label: "Installateurs en Île-de-France" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block text-sm text-brand-600 hover:underline">
                  → {l.label}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
