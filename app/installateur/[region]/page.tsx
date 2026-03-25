import type { Metadata } from "next";
import Link from "next/link";
import SimulateurPAC from "@/components/SimulateurPAC";
import { buildRegionMetadata } from "@/lib/metadata";
import { getRegionData, getAllRegionSlugs, type RegionData } from "@/lib/regions-data";

// ─── Génération statique ──────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllRegionSlugs().map((region) => ({ region }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string }>;
}): Promise<Metadata> {
  const { region } = await params;
  const data = getRegionData(region);
  const nom = data?.nom ?? region.replace(/-/g, " ");
  return buildRegionMetadata(nom);
}

// ─── Sous-composants ─────────────────────────────────────────────────────────

function StatCard({
  icon,
  value,
  label,
  highlight = false,
}: {
  icon: string;
  value: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-5 text-center space-y-1 ${
        highlight
          ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
          : "bg-white border border-slate-200"
      }`}
    >
      <div className="text-2xl">{icon}</div>
      <p className={`text-2xl font-black ${highlight ? "text-white" : "text-slate-800"}`}>
        {value}
      </p>
      <p className={`text-xs ${highlight ? "text-blue-200" : "text-slate-400"}`}>{label}</p>
    </div>
  );
}

function VilleCard({ ville, regionSlug }: { ville: RegionData["villes"][number]; regionSlug: string }) {
  return (
    <Link
      href={`/installateur/${regionSlug}/${ville.slug}`}
      className="card group hover:-translate-y-0.5 transition-all flex flex-col gap-2"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-blue-500 text-lg">📍</span>
          <h3 className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
            {ville.nom}
          </h3>
        </div>
        <span className="badge bg-blue-50 text-blue-600 text-xs flex-shrink-0">
          {ville.nbInstallateurs} RGE
        </span>
      </div>
      <p className="text-xs text-slate-400">
        {ville.codePostaux.slice(0, 3).join(", ")}
        {ville.codePostaux.length > 3 ? "…" : ""}
      </p>
      {ville.specificiteLocale && (
        <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
          {ville.specificiteLocale}
        </p>
      )}
      <span className="text-blue-600 text-xs font-semibold group-hover:underline mt-auto">
        Voir les installateurs →
      </span>
    </Link>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function InstallateurRegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;
  const data = getRegionData(region);

  // Fallback si slug inconnu
  if (!data) {
    return (
      <div className="section container-main text-center">
        <h1 className="text-2xl font-black text-slate-800 mb-4">Région non trouvée</h1>
        <p className="text-slate-500 mb-6">
          Consultez la liste de toutes nos régions disponibles.
        </p>
        <Link href="/" className="btn-primary">
          Retour à l&apos;accueil
        </Link>
      </div>
    );
  }

  // JSON-LD LocalBusiness + BreadcrumbList
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Installateurs PAC RGE – ${data.nom}`,
    description: `Trouvez un installateur certifié RGE pour votre pompe à chaleur en ${data.nom}.`,
    areaServed: { "@type": "AdministrativeArea", name: data.nom },
    serviceType: "Installation pompe à chaleur",
    priceRange: "€€",
    knowsAbout: ["MaPrimeRénov'", "CEE", "Pompe à chaleur air-eau", "RGE Qualibat"],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://pompe-a-chaleur-france.fr" },
      { "@type": "ListItem", position: 2, name: "Installateurs", item: "https://pompe-a-chaleur-france.fr/installateur" },
      { "@type": "ListItem", position: 3, name: data.nom, item: `https://pompe-a-chaleur-france.fr/installateur/${data.slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Combien coûte une pompe à chaleur en ${data.nom} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `En ${data.nom}, le prix d'une PAC air-eau tout compris varie de 10 000 € à 18 000 €. Avec les aides MaPrimeRénov' 2026, les CEE et la TVA à 5,5%, le reste à charge peut descendre à 2 000–6 000 € selon vos revenus. Économies annuelles estimées : ${data.economieAnnuelleMoyenne}.`,
        },
      },
      {
        "@type": "Question",
        name: `Comment trouver un installateur RGE certifié en ${data.nom} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Utilisez notre formulaire de mise en relation pour recevoir 3 devis d'installateurs RGE certifiés en ${data.nom}. Vous pouvez aussi consulter le site qualibat.com ou faire-France.fr pour vérifier les certifications. Notre réseau compte ${data.nbInstallateurs} partenaires certifiés dans la région.`,
        },
      },
      {
        "@type": "Question",
        name: `Quelles aides locales existent en ${data.nom} pour une PAC ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: data.aidesLocales
            ? `En plus des aides nationales (MaPrimeRénov' + CEE + TVA 5,5%), la région ${data.nom} propose ${data.aidesLocales.nom} (${data.aidesLocales.montant}). Ces aides se cumulent avec les dispositifs nationaux.`
            : `En ${data.nom}, les aides nationales s'appliquent pleinement : MaPrimeRénov' (20 à 65%), CEE (600 à 1 800 €) et TVA à 5,5%. Renseignez-vous auprès de votre mairie pour d'éventuelles aides communales.`,
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Hero géo-ciblé ── */}
      <header className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative container-main max-w-4xl">
          {/* Fil d'Ariane */}
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/installateur/ile-de-france" className="hover:text-white transition-colors">Installateurs</Link>
            <span>/</span>
            <span className="text-white">{data.nom}</span>
          </nav>

          <div className="flex flex-wrap gap-2 mb-5">
            <span className="badge bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              📍 {data.nom}
            </span>
            <span className="badge bg-white/10 text-slate-300">
              {data.nbInstallateurs} installateurs RGE
            </span>
            <span className="badge bg-white/10 text-slate-300">
              ⚡ Délai moyen : {data.delaiMoyen}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black leading-[1.1] mb-5">
            Installateur PAC RGE<br />
            <span className="text-blue-400">en {data.nom}</span> :<br />
            <span className="text-slate-300 text-2xl md:text-3xl">
              Devis Gratuit sous 48h
            </span>
          </h1>

          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed mb-8">
            {data.descriptionLocale}
          </p>

          {/* CTA Hero */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all text-white font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-orange-900/40 text-base"
            >
              <span className="text-xl">📋</span>
              <div className="leading-tight">
                Recevoir 3 devis gratuits<br />
                <span className="text-orange-100 font-normal text-sm">en {data.nom} · Sous 48h</span>
              </div>
            </Link>
            <a
              href="#simulateur"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-6 py-4 rounded-2xl transition-colors text-sm"
            >
              ⚡ Calculer mes aides
            </a>
          </div>
        </div>
      </header>

      <div className="container-main max-w-4xl py-12 md:py-16 space-y-16">

        {/* ── Stats locales ── */}
        <section aria-label={`Statistiques PAC en ${data.nom}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon="🏆" value={`${data.nbInstallateurs}`} label="Installateurs RGE" highlight />
            <StatCard icon="⚡" value={data.delaiMoyen} label="Délai d'installation" />
            <StatCard icon="💰" value={data.economieAnnuelleMoyenne} label="Économies / an" />
            <StatCard icon="📊" value={data.nbDossiersMaPrime2025} label="Dossiers MaPrimeRénov' 2025" />
          </div>
        </section>

        {/* ── Contexte local ── */}
        <section className="grid md:grid-cols-2 gap-6">
          {/* Climat */}
          <div className="card space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
                🌡️
              </div>
              <h2 className="font-black text-slate-800">Climat en {data.nomCourt}</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{data.climat}</p>
            <div className="bg-blue-50 rounded-xl p-3 text-sm text-blue-800">
              <strong>Impact sur le COP :</strong> Les températures locales déterminent directement
              l'efficacité de votre PAC et donc vos économies réelles.
            </div>
          </div>

          {/* Conseil local */}
          <div className="card space-y-3 border-l-4 border-orange-400">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl">
                💡
              </div>
              <h2 className="font-black text-slate-800">Conseil local expert</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{data.conseillLocal}</p>
          </div>

          {/* Aide locale si disponible */}
          {data.aidesLocales && (
            <div className="card border-2 border-emerald-300 bg-emerald-50/40 col-span-full space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-xl shadow-sm">
                    🎯
                  </div>
                  <div>
                    <span className="badge bg-emerald-500 text-white text-xs font-bold mb-0.5">
                      Aide régionale exclusive
                    </span>
                    <h2 className="font-black text-slate-800">{data.aidesLocales.nom}</h2>
                  </div>
                </div>
                <span className="text-2xl font-black text-emerald-700 flex-shrink-0">
                  + {data.aidesLocales.montant}
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Cette aide régionale est <strong>cumulable avec MaPrimeRénov'</strong> et les CEE.
                Elle peut encore réduire votre reste à charge.
                {data.aidesLocales.url && (
                  <> Renseignez-vous sur{" "}
                    <a
                      href={data.aidesLocales.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline hover:text-blue-800"
                    >
                      {data.aidesLocales.url.replace("https://", "")}
                    </a>.
                  </>
                )}
              </p>
            </div>
          )}
        </section>

        {/* ── CTA intermédiaire haute conversion ── */}
        <div className="relative bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-8 text-white overflow-hidden">
          <div aria-hidden="true" className="absolute -top-8 -right-8 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="font-bold text-orange-100 text-sm">
                🏆 {data.nbInstallateurs} installateurs RGE certifiés en {data.nom}
              </p>
              <h3 className="text-2xl font-black">Obtenez 3 devis comparatifs</h3>
              <p className="text-orange-100 text-sm">
                Gratuit · Sans engagement · Réponse sous 48h · Aides MaPrimeRénov' incluses
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 bg-white text-orange-600 hover:bg-orange-50 active:scale-95 transition-all font-extrabold px-8 py-4 rounded-2xl shadow-xl text-base whitespace-nowrap"
            >
              📋 Démarrer maintenant →
            </Link>
          </div>
        </div>

        {/* ── Villes couvertes ── */}
        <section aria-labelledby="villes-titre">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h2 id="villes-titre" className="text-2xl font-black text-slate-900">
                Villes couvertes en {data.nom}
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Cliquez sur une ville pour voir les installateurs locaux et les aides spécifiques.
              </p>
            </div>
            <span className="badge bg-blue-100 text-blue-700 font-bold">
              {data.villes.reduce((acc, v) => acc + v.nbInstallateurs, 0)} installateurs au total
            </span>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {data.villes.map((ville) => (
              <VilleCard key={ville.slug} ville={ville} regionSlug={data.slug} />
            ))}
          </div>
        </section>

        {/* ── Processus en 4 étapes ── */}
        <section aria-labelledby="processus-titre">
          <div className="text-center mb-8">
            <h2 id="processus-titre" className="text-2xl font-black text-slate-900">
              Comment ça marche ?
            </h2>
            <p className="text-slate-500 mt-2">De la demande à la pose : un processus simple en 4 étapes.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { n: "1", icon: "📝", titre: "Décrivez votre projet", desc: "Surface, chauffage actuel, revenus. 2 minutes chrono." },
              { n: "2", icon: "🔍", titre: "Mise en relation RGE", desc: "Nous sélectionnons les meilleurs installateurs de votre zone.", highlight: true },
              { n: "3", icon: "📋", titre: "3 devis comparatifs", desc: "Sous 48h, avec détail des aides et du reste à charge." },
              { n: "4", icon: "🏠", titre: "Installation + Aides", desc: "L'installateur gère votre dossier MaPrimeRénov'." },
            ].map((step) => (
              <div
                key={step.n}
                className={`rounded-2xl p-5 text-center space-y-3 ${
                  step.highlight
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-slate-50 border border-slate-200"
                }`}
              >
                <div className="text-3xl">{step.icon}</div>
                <div
                  className={`w-7 h-7 rounded-full mx-auto flex items-center justify-center text-xs font-black ${
                    step.highlight ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {step.n}
                </div>
                <h3 className={`font-bold text-sm ${step.highlight ? "text-white" : "text-slate-800"}`}>
                  {step.titre}
                </h3>
                <p className={`text-xs leading-relaxed ${step.highlight ? "text-blue-200" : "text-slate-500"}`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Simulateur ── */}
        <section id="simulateur" aria-labelledby="sim-titre" className="scroll-mt-20">
          <div className="text-center mb-8">
            <span className="badge bg-blue-100 text-blue-700 mb-3">Estimation gratuite</span>
            <h2 id="sim-titre" className="text-2xl md:text-3xl font-black text-slate-900">
              Calculez vos aides en {data.nom}
            </h2>
            <p className="text-slate-500 mt-2">
              Résultats personnalisés en 30 secondes. Sans inscription.
            </p>
          </div>
          <SimulateurPAC affiliateUrl="/contact" />
        </section>

        {/* ── FAQ locale ── */}
        <section aria-labelledby="faq-titre">
          <h2 id="faq-titre" className="text-2xl font-black text-slate-900 mb-6">
            FAQ – Pompe à chaleur en {data.nom}
          </h2>
          <div className="space-y-3">
            {faqSchema.mainEntity.map(({ name, acceptedAnswer }) => (
              <details key={name} className="card group cursor-pointer">
                <summary className="font-semibold text-slate-800 list-none flex justify-between items-start gap-3 group-open:text-blue-700">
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

        {/* ── Autres régions ── */}
        <section aria-labelledby="regions-titre">
          <h2 id="regions-titre" className="text-xl font-black text-slate-900 mb-4">
            Trouvez un installateur dans une autre région
          </h2>
          <div className="flex flex-wrap gap-2">
            {getAllRegionSlugs()
              .filter((s) => s !== region)
              .map((s) => {
                const r = getRegionData(s)!;
                return (
                  <Link
                    key={s}
                    href={`/installateur/${s}`}
                    className="badge bg-slate-100 text-slate-700 hover:bg-blue-100 hover:text-blue-700 transition-colors border border-slate-200 cursor-pointer py-2 px-4 text-sm"
                  >
                    📍 {r.nom}
                    <span className="ml-1.5 text-slate-400 text-xs">{r.nbInstallateurs} RGE</span>
                  </Link>
                );
              })}
          </div>
        </section>
      </div>
    </>
  );
}
