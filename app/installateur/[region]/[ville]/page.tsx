import type { Metadata } from "next";
import Link from "next/link";
import SimulateurPAC from "@/components/SimulateurPAC";
import { buildRegionMetadata } from "@/lib/metadata";
import { getRegionData, getAllRegionSlugs, type RegionData } from "@/lib/regions-data";

// ─── Génération statique ──────────────────────────────────────────────────────

export function generateStaticParams() {
  const params: { region: string; ville: string }[] = [];
  for (const regionSlug of getAllRegionSlugs()) {
    const data = getRegionData(regionSlug);
    if (data) {
      for (const ville of data.villes) {
        params.push({ region: regionSlug, ville: ville.slug });
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string; ville: string }>;
}): Promise<Metadata> {
  const { region, ville } = await params;
  const regionData = getRegionData(region);
  const villeData = regionData?.villes.find((v) => v.slug === ville);
  const villeNom = villeData?.nom ?? ville.replace(/-/g, " ");
  const regionNom = regionData?.nom ?? region.replace(/-/g, " ");
  return buildRegionMetadata(regionNom, villeNom);
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function InstallateurVillePage({
  params,
}: {
  params: Promise<{ region: string; ville: string }>;
}) {
  const { region, ville } = await params;
  const regionData = getRegionData(region);
  const villeData = regionData?.villes.find((v) => v.slug === ville);

  if (!regionData || !villeData) {
    return (
      <div className="section container-main text-center">
        <h1 className="text-2xl font-black text-slate-800 mb-4">Page non trouvée</h1>
        <Link href="/" className="btn-primary">Retour à l&apos;accueil</Link>
      </div>
    );
  }

  // JSON-LD schemas
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Installateurs PAC RGE – ${villeData.nom}`,
    description: `${villeData.nbInstallateurs} installateurs RGE certifiés pour votre pompe à chaleur à ${villeData.nom}.`,
    address: {
      "@type": "PostalAddress",
      addressLocality: villeData.nom,
      addressRegion: regionData.nom,
      addressCountry: "FR",
    },
    areaServed: { "@type": "City", name: villeData.nom },
    serviceType: "Installation pompe à chaleur",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://pompe-a-chaleur-france.fr" },
      { "@type": "ListItem", position: 2, name: "Installateurs", item: "https://pompe-a-chaleur-france.fr/installateur" },
      { "@type": "ListItem", position: 3, name: regionData.nom, item: `https://pompe-a-chaleur-france.fr/installateur/${regionData.slug}` },
      { "@type": "ListItem", position: 4, name: villeData.nom, item: `https://pompe-a-chaleur-france.fr/installateur/${regionData.slug}/${villeData.slug}` },
    ],
  };

  const faqLocalSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Quel est le prix d'une pompe à chaleur à ${villeData.nom} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `À ${villeData.nom}, le prix d'une PAC air-eau varie entre 10 000 € et 18 000 € (fourniture + installation). Avec les aides MaPrimeRénov' 2026 et les primes CEE, le reste à charge peut descendre à 2 000–6 000 € selon vos revenus. Économies estimées : ${regionData.economieAnnuelleMoyenne}/an.`,
        },
      },
      {
        "@type": "Question",
        name: `Combien d'installateurs RGE à ${villeData.nom} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Notre réseau compte ${villeData.nbInstallateurs} installateurs RGE certifiés à ${villeData.nom} et dans ses environs (codes postaux : ${villeData.codePostaux.join(", ")}). Utilisez notre formulaire pour recevoir 3 devis comparatifs sous 48h.`,
        },
      },
    ],
  };

  // Villes proches (autres villes de la région)
  const villesProches = regionData.villes.filter((v) => v.slug !== ville).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLocalSchema) }} />

      {/* ── Hero ville ── */}
      <header className="bg-gradient-to-br from-blue-950 to-blue-900 text-white py-14 md:py-20">
        <div className="container-main max-w-4xl">
          {/* Fil d'Ariane */}
          <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-xs text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href={`/installateur/${regionData.slug}`} className="hover:text-white transition-colors">
              {regionData.nom}
            </Link>
            <span>/</span>
            <span className="text-white font-medium">{villeData.nom}</span>
          </nav>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="badge bg-orange-500/20 text-orange-300 border border-orange-500/30 font-bold">
              📍 {villeData.nom}
            </span>
            <span className="badge bg-white/10 text-slate-300">
              {villeData.nbInstallateurs} installateurs RGE
            </span>
            {villeData.codePostaux.slice(0, 2).map((cp) => (
              <span key={cp} className="badge bg-white/10 text-slate-400 text-xs">{cp}</span>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-black leading-tight mb-4">
            Installateur{" "}
            <span className="text-blue-300">pompe à chaleur RGE</span><br />
            à <span className="text-white">{villeData.nom}</span>{" "}
            <span className="text-slate-400 text-2xl md:text-3xl">– Devis Gratuit 2026</span>
          </h1>

          <p className="text-slate-300 text-lg max-w-xl leading-relaxed mb-6">
            {villeData.nbInstallateurs} installateurs certifiés RGE disponibles à {villeData.nom}.
            Recevez <strong className="text-white">3 devis comparatifs</strong> sous 48h
            avec calcul des aides MaPrimeRénov' inclus.
          </p>

          {villeData.specificiteLocale && (
            <div className="bg-blue-800/50 border border-blue-600/40 rounded-xl p-4 max-w-xl mb-6">
              <p className="text-blue-200 text-sm leading-relaxed">
                <strong className="text-white">💡 Spécificité locale : </strong>
                {villeData.specificiteLocale}
              </p>
            </div>
          )}

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all text-white font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-orange-900/40 text-base"
          >
            <span className="text-xl">📋</span>
            <div className="leading-tight">
              Recevoir 3 devis gratuits à {villeData.nom}<br />
              <span className="text-orange-100 font-normal text-sm">Installateurs RGE · Réponse sous 48h</span>
            </div>
          </Link>
        </div>
      </header>

      <div className="container-main max-w-4xl py-12 space-y-14">

        {/* ── Infos clés ville ── */}
        <section aria-label={`Informations PAC à ${villeData.nom}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "🏆", val: `${villeData.nbInstallateurs}`, label: "Installateurs RGE", hl: true },
              { icon: "📮", val: villeData.codePostaux[0], label: "Code postal principal", hl: false },
              { icon: "💰", val: regionData.economieAnnuelleMoyenne, label: "Économies / an estimées", hl: false },
              { icon: "⚡", val: regionData.delaiMoyen, label: "Délai d'installation", hl: false },
            ].map(({ icon, val, label, hl }) => (
              <div
                key={label}
                className={`rounded-2xl p-4 text-center space-y-1 ${
                  hl ? "bg-blue-600 text-white shadow-md shadow-blue-200" : "bg-white border border-slate-200"
                }`}
              >
                <div className="text-xl">{icon}</div>
                <p className={`text-lg font-black ${hl ? "text-white" : "text-slate-800"}`}>{val}</p>
                <p className={`text-xs ${hl ? "text-blue-200" : "text-slate-400"}`}>{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Aides disponibles ── */}
        <section aria-labelledby="aides-ville-titre" className="bg-slate-50 rounded-3xl p-6 md:p-8">
          <h2 id="aides-ville-titre" className="text-xl font-black text-slate-900 mb-5">
            Aides disponibles à {villeData.nom} en 2026
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "MaPrimeRénov' ANAH", montant: "20% à 65%", desc: "Selon vos revenus. Ménage très modeste : jusqu'à 13 000 €.", color: "emerald", icon: "🏛️" },
              { label: "Prime CEE", montant: "600 – 1 800 €", desc: "Certificats d'Économies d'Énergie, versés par les fournisseurs.", color: "blue", icon: "⚡" },
              { label: "TVA à 5,5%", montant: "~1 700 €", desc: "Sur la fourniture et la pose. Économie vs TVA standard 20%.", color: "violet", icon: "📄" },
              ...(regionData.aidesLocales
                ? [{
                    label: regionData.aidesLocales.nom,
                    montant: regionData.aidesLocales.montant,
                    desc: `Aide régionale ${regionData.nom} cumulable avec les aides nationales.`,
                    color: "orange",
                    icon: "🎯",
                  }]
                : []),
            ].map((aide) => (
              <div key={aide.label} className="bg-white rounded-xl p-4 border border-slate-200 flex gap-3 items-start">
                <span className="text-xl flex-shrink-0">{aide.icon}</span>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className="font-bold text-slate-800 text-sm">{aide.label}</p>
                    <span className={`badge bg-${aide.color}-100 text-${aide.color}-700 text-xs font-bold`}>
                      + {aide.montant}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{aide.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Simulateur ── */}
        <section aria-labelledby="sim-ville-titre">
          <div className="text-center mb-8">
            <h2 id="sim-ville-titre" className="text-2xl font-black text-slate-900">
              Simulez vos aides à {villeData.nom}
            </h2>
            <p className="text-slate-500 mt-2 text-sm">
              Résultats personnalisés en 30 secondes. Sans inscription.
            </p>
          </div>
          <SimulateurPAC affiliateUrl="/contact" />
        </section>

        {/* ── FAQ locale ── */}
        <section aria-labelledby="faq-ville-titre">
          <h2 id="faq-ville-titre" className="text-xl font-black text-slate-900 mb-5">
            Questions fréquentes – PAC à {villeData.nom}
          </h2>
          <div className="space-y-3">
            {faqLocalSchema.mainEntity.map(({ name, acceptedAnswer }) => (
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

        {/* ── Villes proches ── */}
        {villesProches.length > 0 && (
          <section aria-labelledby="proches-titre">
            <h2 id="proches-titre" className="text-lg font-black text-slate-900 mb-4">
              Installateurs PAC dans les villes proches
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {villesProches.map((v) => (
                <Link
                  key={v.slug}
                  href={`/installateur/${regionData.slug}/${v.slug}`}
                  className="card text-center group hover:border-blue-300 transition-colors"
                >
                  <p className="text-base mb-1">📍</p>
                  <p className="font-bold text-slate-800 text-sm group-hover:text-blue-700 transition-colors">
                    {v.nom}
                  </p>
                  <p className="text-xs text-slate-400">{v.nbInstallateurs} RGE</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── Lien retour région ── */}
        <div className="text-center">
          <Link
            href={`/installateur/${regionData.slug}`}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors"
          >
            ← Voir tous les installateurs en {regionData.nom}
          </Link>
        </div>
      </div>
    </>
  );
}
