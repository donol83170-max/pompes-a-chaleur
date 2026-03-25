import type { Metadata } from "next";
import Link from "next/link";
import SimulateurPAC from "@/components/SimulateurPAC";
import { buildMetadata } from "@/lib/metadata";

// ─── SEO ──────────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  title: "Reste à Charge Pompe à Chaleur 1 Euro 2026 : Qui Peut en Bénéficier ?",
  description:
    "La PAC à 1 euro existe-t-elle encore en 2026 ? Découvrez qui peut obtenir une pompe à chaleur quasi-gratuite, les conditions MaPrimeRénov', le reste à charge réel et comment en bénéficier.",
  path: "/reste-a-charge-pompe-a-chaleur-1-euro-2026",
  keywords: [
    "reste à charge pompe à chaleur 1 euro 2026",
    "PAC gratuite 2026",
    "pompe à chaleur 1 euro",
    "reste à charge PAC",
    "PAC quasi gratuite ménages modestes",
    "MaPrimeRénov reste à charge",
    "financement pompe à chaleur 2026",
  ],
});

// ─── Données ──────────────────────────────────────────────────────────────────

const TRANCHES_DETAIL = [
  {
    nom: "Très modestes",
    revenu1p: "< 17 009 €",
    taux: 65,
    maPrime: "8 450 €",
    cee: "1 800 €",
    tva: "1 740 €",
    bonusFioul: "1 500 €",
    totalAides: "~13 490 €",
    resteCharge: "~500 € – 2 000 €",
    eligible1euro: true,
    color: "emerald",
    icon: "🟢",
  },
  {
    nom: "Modestes",
    revenu1p: "< 21 805 €",
    taux: 50,
    maPrime: "6 500 €",
    cee: "1 500 €",
    tva: "1 740 €",
    bonusFioul: "1 500 €",
    totalAides: "~11 240 €",
    resteCharge: "~2 000 € – 4 000 €",
    eligible1euro: false,
    color: "blue",
    icon: "🔵",
  },
  {
    nom: "Intermédiaires",
    revenu1p: "< 30 549 €",
    taux: 40,
    maPrime: "5 200 €",
    cee: "1 000 €",
    tva: "1 740 €",
    bonusFioul: "0 €",
    totalAides: "~7 940 €",
    resteCharge: "~4 000 € – 7 000 €",
    eligible1euro: false,
    color: "violet",
    icon: "🟣",
  },
  {
    nom: "Supérieurs",
    revenu1p: "≥ 30 549 €",
    taux: 20,
    maPrime: "2 600 €",
    cee: "600 €",
    tva: "1 740 €",
    bonusFioul: "0 €",
    totalAides: "~4 940 €",
    resteCharge: "~7 000 € – 11 000 €",
    eligible1euro: false,
    color: "slate",
    icon: "⚪",
  },
];

const CONDITIONS_PAC_1EURO = [
  {
    icon: "📋",
    titre: "Logement de plus de 2 ans",
    desc: "Votre résidence principale doit être achevée depuis au moins 2 ans à la date des travaux.",
  },
  {
    icon: "💰",
    titre: "Revenus très modestes (tranche 1)",
    desc: "Seuls les ménages de la tranche \"Très modestes\" ANAH peuvent approcher le reste à charge zéro. Exemple : personne seule < 17 009 €/an hors Île-de-France.",
  },
  {
    icon: "🔧",
    titre: "Installateur certifié RGE",
    desc: "L'entreprise doit impérativement être certifiée RGE (Reconnu Garant de l'Environnement). Sans cette certification, aucune aide n'est accordée.",
  },
  {
    icon: "🏛️",
    titre: "Demande MaPrimeRénov' préalable",
    desc: "Le dossier ANAH doit être déposé et accepté AVANT le début des travaux. Toute installation débutée sans accord préalable perd le droit à l'aide.",
  },
  {
    icon: "🛢️",
    titre: "Remplacement d'énergie fossile (bonus)",
    desc: "Si vous remplacez une chaudière fioul ou gaz, un bonus supplémentaire de 1 500 € (\"bonus sortie fossile\") réduit encore le reste à charge.",
  },
  {
    icon: "📍",
    titre: "Résidence principale occupée",
    desc: "Le logement doit être votre résidence principale. Les résidences secondaires et logements locatifs ont des règles différentes.",
  },
];

const ETAPES = [
  {
    n: "1",
    titre: "Vérifiez votre éligibilité",
    desc: "Utilisez notre simulateur pour estimer vos aides en fonction de vos revenus et votre surface. Résultats en 30 secondes.",
    cta: false,
  },
  {
    n: "2",
    titre: "Obtenez 3 devis d'installateurs RGE",
    desc: "Comparez les offres certifiées dans votre région. Un bon installateur peut négocier les primes CEE et optimiser votre dossier.",
    cta: true,
  },
  {
    n: "3",
    titre: "Déposez votre dossier ANAH",
    desc: "Sur maprimerenov.gouv.fr, avant tout début de travaux. Votre installateur peut vous accompagner dans cette étape.",
    cta: false,
  },
  {
    n: "4",
    titre: "Faites réaliser les travaux",
    desc: "L'installateur RGE pose la PAC et émet la facture conforme au dossier validé.",
    cta: false,
  },
  {
    n: "5",
    titre: "Recevez votre aide",
    desc: "L'ANAH verse MaPrimeRénov' directement sur votre compte bancaire sous 3 à 6 semaines après transmission de la facture.",
    cta: false,
  },
];

// JSON-LD
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Reste à Charge Pompe à Chaleur 1 Euro 2026 : Qui Peut en Bénéficier ?",
  description: "Guide complet sur le reste à charge PAC quasi nul en 2026 : conditions, montants réels, démarches.",
  author: { "@type": "Organization", name: "PAC France" },
  datePublished: "2026-01-10",
  dateModified: "2026-03-20",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://pompe-a-chaleur-france.fr/reste-a-charge-pompe-a-chaleur-1-euro-2026",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "La pompe à chaleur à 1 euro existe-t-elle encore en 2026 ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pas officiellement. Il n'existe pas de dispositif \"PAC à 1 euro\" officiel en 2026, contrairement à l'ancien programme chaudière à 1 euro. Cependant, les ménages très modestes remplaçant une chaudière fioul peuvent atteindre un reste à charge inférieur à 1 000 € grâce au cumul MaPrimeRénov' (65%) + CEE (1 800 €) + TVA 5,5% + bonus sortie fioul (1 500 €).",
      },
    },
    {
      "@type": "Question",
      name: "Quel est le reste à charge réel pour une PAC en 2026 ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le reste à charge varie de 500 € à 11 000 € selon votre tranche de revenus. Les ménages très modestes (revenu < 17 009 €/an, 1 personne) peuvent obtenir jusqu'à 13 490 € d'aides cumulées pour une PAC à 13 000-14 000 €, soit un reste à charge de 500 à 2 000 €.",
      },
    },
    {
      "@type": "Question",
      name: "Peut-on financer le reste à charge avec un prêt ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. L'Éco-PTZ (prêt à taux zéro) permet de financer jusqu'à 30 000 € de travaux de rénovation énergétique sans intérêts, cumulable avec MaPrimeRénov'. Des banques proposent également des prêts travaux verts à taux préférentiels.",
      },
    },
    {
      "@type": "Question",
      name: "Quels justificatifs faut-il pour demander MaPrimeRénov' ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vous aurez besoin de : l'avis d'imposition (N-1), un justificatif de propriété, le devis de l'installateur RGE, et les coordonnées bancaires. Le dossier se dépose sur maprimerenov.gouv.fr avant le démarrage des travaux.",
      },
    },
  ],
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ResteAChargePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Hero haute intention ── */}
      <header className="bg-gradient-to-br from-emerald-900 via-blue-950 to-slate-900 text-white py-16 md:py-24">
        <div className="container-main max-w-4xl">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-sm text-emerald-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span>Aides PAC</span>
            <span>/</span>
            <span className="text-white">Reste à charge 2026</span>
          </nav>

          <div className="flex flex-wrap gap-2 mb-5">
            <span className="badge bg-orange-500/20 text-orange-300 border border-orange-500/30 font-bold">
              🔥 Article haute conversion
            </span>
            <span className="badge bg-white/10 text-slate-300">⏱ 6 min de lecture</span>
            <span className="badge bg-white/10 text-slate-300">Mis à jour mars 2026</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black leading-[1.1] mb-5">
            Reste à charge pompe à chaleur<br />
            <span className="text-emerald-400">à 1 euro</span> en 2026 :<br />
            <span className="text-slate-300 text-2xl md:text-3xl">Qui peut vraiment en bénéficier ?</span>
          </h1>

          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed mb-8">
            Vous avez entendu parler de la <strong className="text-white">PAC quasi gratuite</strong>.
            Mais est-ce vraiment possible ? On vous dit la vérité sur les montants réels,
            les conditions strictes et <strong className="text-white">comment optimiser votre dossier</strong>.
          </p>

          {/* Réponse directe (rich snippet visé) */}
          <div className="bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl p-5 max-w-2xl">
            <p className="text-emerald-300 font-bold text-sm uppercase tracking-wide mb-2">
              📌 Réponse directe
            </p>
            <p className="text-white leading-relaxed">
              Il n'existe <strong>pas de PAC à 1 euro officielle</strong> en 2026. Mais les ménages
              <strong> très modestes</strong> remplaçant une chaudière fioul peuvent atteindre un reste
              à charge de <strong className="text-emerald-300">500 € à 2 000 €</strong> grâce au cumul
              des aides. Pour les autres tranches, comptez 2 000 € à 11 000 €.
            </p>
          </div>
        </div>
      </header>

      <div className="container-main max-w-4xl py-12 md:py-16 space-y-16">

        {/* ── Tableau reste à charge par tranche ── */}
        <section aria-labelledby="tableau-aides-titre">
          <div className="text-center mb-8">
            <span className="badge bg-emerald-100 text-emerald-700 mb-3">Chiffres officiels 2026</span>
            <h2 id="tableau-aides-titre" className="text-2xl md:text-3xl font-black text-slate-900">
              Reste à charge réel selon vos revenus
            </h2>
            <p className="text-slate-500 mt-2 max-w-xl mx-auto">
              Exemple pour une PAC air-eau à 13 000 €, maison de 100 m², remplacement chaudière fioul.
            </p>
          </div>

          {/* Cards par tranche */}
          <div className="grid md:grid-cols-2 gap-5 mb-6">
            {TRANCHES_DETAIL.map((t) => (
              <div
                key={t.nom}
                className={`rounded-2xl overflow-hidden border-2 ${
                  t.eligible1euro
                    ? "border-emerald-400 shadow-lg shadow-emerald-100"
                    : "border-slate-200"
                }`}
              >
                {/* Header tranche */}
                <div
                  className={`px-5 py-3 flex items-center justify-between ${
                    t.eligible1euro
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{t.icon}</span>
                    <div>
                      <p className="font-black text-sm">{t.nom}</p>
                      <p className={`text-xs ${t.eligible1euro ? "text-emerald-100" : "text-slate-400"}`}>
                        {t.revenu1p} (1 pers.)
                      </p>
                    </div>
                  </div>
                  {t.eligible1euro && (
                    <span className="badge bg-white/30 text-white text-xs font-bold">
                      ⭐ Reste à charge minimal
                    </span>
                  )}
                </div>

                {/* Détail aides */}
                <div className="bg-white p-5 space-y-2">
                  {[
                    ["MaPrimeRénov' (" + t.taux + "%)", t.maPrime, true],
                    ["Prime CEE", t.cee, true],
                    ["Gain TVA 5,5%", t.tva, true],
                    ["Bonus sortie fioul", t.bonusFioul, t.bonusFioul !== "0 €"],
                    ["Total aides", t.totalAides, true],
                  ].map(([label, valeur, show]) =>
                    show ? (
                      <div key={String(label)} className="flex justify-between text-sm items-center">
                        <span className="text-slate-500">{label}</span>
                        <span
                          className={`font-bold ${
                            label === "Total aides"
                              ? t.eligible1euro ? "text-emerald-700 text-base" : "text-blue-700 text-base"
                              : "text-slate-800"
                          }`}
                        >
                          + {valeur}
                        </span>
                      </div>
                    ) : null
                  )}

                  <div className={`rounded-xl p-3 mt-2 text-center ${t.eligible1euro ? "bg-emerald-50 border border-emerald-200" : "bg-slate-50 border border-slate-200"}`}>
                    <p className="text-xs text-slate-500 mb-0.5">Reste à charge estimé</p>
                    <p className={`text-2xl font-black ${t.eligible1euro ? "text-emerald-700" : "text-slate-800"}`}>
                      {t.resteCharge}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-400 text-center">
            * Estimation sur base d'une PAC air-eau à 13 000 €, remplacement chaudière fioul, 1 personne hors Île-de-France. Barèmes ANAH 2026.
          </p>
        </section>

        {/* ── CTA haute intention ── */}
        <div className="relative bg-gradient-to-r from-emerald-600 to-blue-700 rounded-3xl p-8 md:p-10 text-white overflow-hidden">
          <div aria-hidden="true" className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <p className="text-emerald-200 font-semibold text-sm mb-1">Pour les ménages très modestes</p>
              <h3 className="text-2xl font-black mb-2">
                Votre PAC peut coûter moins de 2 000 €
              </h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Un installateur RGE peut optimiser votre dossier MaPrimeRénov' et maximiser
                les primes CEE. Recevez 3 devis gratuits et comparez.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all text-white font-extrabold px-8 py-5 rounded-2xl shadow-xl shadow-orange-900/30 text-base whitespace-nowrap"
            >
              <span className="text-xl">📋</span>
              <div className="text-left leading-tight">
                Vérifier mon éligibilité<br />
                <span className="text-orange-100 font-normal text-sm">et recevoir 3 devis gratuits</span>
              </div>
            </Link>
          </div>
        </div>

        {/* ── Conditions pour le reste à charge minimal ── */}
        <section aria-labelledby="conditions-titre">
          <div className="text-center mb-8">
            <h2 id="conditions-titre" className="text-2xl md:text-3xl font-black text-slate-900">
              Les 6 conditions pour un reste à charge minimal
            </h2>
            <p className="text-slate-500 mt-2">Toutes doivent être réunies pour optimiser vos aides.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {CONDITIONS_PAC_1EURO.map((c, i) => (
              <div key={c.titre} className="card flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg flex-shrink-0 shadow-sm">
                  {c.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-xs font-black flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <h3 className="font-bold text-slate-800 text-sm">{c.titre}</h3>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Éco-PTZ : financer le reste ── */}
        <section className="bg-blue-50 border border-blue-200 rounded-3xl p-6 md:p-8">
          <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
            <span>🏦</span> Comment financer le reste à charge ?
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                titre: "Éco-PTZ",
                desc: "Prêt à taux zéro jusqu'à 30 000 €, cumulable avec MaPrimeRénov'. Remboursement sur 20 ans maximum.",
                badge: "Sans intérêts",
                badgeColor: "bg-emerald-100 text-emerald-700",
              },
              {
                titre: "Aide Action Logement",
                desc: "Pour les salariés du secteur privé : aide entre 1 500 € et 3 000 € pour travaux de rénovation énergétique.",
                badge: "Pour salariés",
                badgeColor: "bg-blue-100 text-blue-700",
              },
              {
                titre: "Aides locales",
                desc: "Certaines régions, départements et communes complètent les aides nationales. Renseignez-vous auprès de votre mairie.",
                badge: "Cumulable",
                badgeColor: "bg-violet-100 text-violet-700",
              },
            ].map((opt) => (
              <div key={opt.titre} className="bg-white rounded-xl p-4 space-y-2">
                <span className={`badge text-xs ${opt.badgeColor}`}>{opt.badge}</span>
                <h3 className="font-bold text-slate-800">{opt.titre}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{opt.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Étapes ── */}
        <section aria-labelledby="etapes-titre">
          <h2 id="etapes-titre" className="text-2xl font-black text-slate-900 mb-8 text-center">
            Comment obtenir le maximum d&apos;aides en 5 étapes
          </h2>
          <div className="space-y-4">
            {ETAPES.map((step) => (
              <div key={step.n} className="flex gap-5 items-start">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white font-black text-sm flex items-center justify-center flex-shrink-0 shadow-md">
                  {step.n}
                </div>
                <div className={`card flex-1 ${step.cta ? "border-orange-200 bg-orange-50/40" : ""}`}>
                  <h3 className="font-bold text-slate-800 mb-1">{step.titre}</h3>
                  <p className="text-sm text-slate-500">{step.desc}</p>
                  {step.cta && (
                    <Link
                      href="/contact"
                      className="inline-flex mt-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors"
                    >
                      📋 Obtenir mes devis →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section aria-labelledby="faq-titre">
          <h2 id="faq-titre" className="text-2xl font-black text-slate-900 mb-6">
            Questions fréquentes
          </h2>
          <div className="space-y-3">
            {faqSchema.mainEntity.map(({ name, acceptedAnswer }) => (
              <details key={name} className="card group cursor-pointer">
                <summary className="font-semibold text-slate-800 list-none flex justify-between items-start gap-3 group-open:text-emerald-700">
                  {name}
                  <span className="text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0 text-xl leading-none">↓</span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {acceptedAnswer.text}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Simulateur ── */}
        <section aria-labelledby="sim-titre">
          <div className="text-center mb-8">
            <span className="badge bg-orange-100 text-orange-700 mb-3">Calculez maintenant</span>
            <h2 id="sim-titre" className="text-2xl md:text-3xl font-black text-slate-900">
              Quel sera votre reste à charge exact ?
            </h2>
            <p className="text-slate-500 mt-2">
              Simulez en 30 secondes selon votre surface et vos revenus réels.
            </p>
          </div>
          <SimulateurPAC affiliateUrl="/contact" />
        </section>
      </div>
    </>
  );
}
