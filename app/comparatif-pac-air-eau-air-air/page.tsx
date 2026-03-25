import type { Metadata } from "next";
import Link from "next/link";
import SimulateurAides from "@/components/SimulateurAides";
import { comparatifMetadata } from "@/lib/metadata";

export const metadata: Metadata = comparatifMetadata;

const COMPARATIF = {
  criteres: [
    {
      critere: "Prix installation",
      airEau: "10 000 – 18 000 €",
      airAir: "3 000 – 8 000 €",
      avantage: "airAir",
    },
    {
      critere: "COP (efficacité)",
      airEau: "3 à 5",
      airAir: "3 à 4",
      avantage: "airEau",
    },
    {
      critere: "Chauffage central",
      airEau: "✅ Oui (radiateurs, plancher)",
      airAir: "❌ Non (ventilo-convecteurs)",
      avantage: "airEau",
    },
    {
      critere: "Eau chaude sanitaire",
      airEau: "✅ Avec ballon thermodynamique",
      airAir: "❌ Non",
      avantage: "airEau",
    },
    {
      critere: "Climatisation (été)",
      airEau: "⚠️ Possible selon modèle",
      airAir: "✅ Oui (réversible)",
      avantage: "airAir",
    },
    {
      critere: "Aides de l'État 2026",
      airEau: "Jusqu'à 65% (MaPrimeRénov')",
      airAir: "Jusqu'à 40%",
      avantage: "airEau",
    },
    {
      critere: "Travaux d'installation",
      airEau: "Importants (plomberie, plancher)",
      airAir: "Légers (percement mural)",
      avantage: "airAir",
    },
    {
      critere: "Économies annuelles",
      airEau: "1 000 – 2 000 €/an",
      airAir: "400 – 900 €/an",
      avantage: "airEau",
    },
    {
      critere: "Durée de vie",
      airEau: "15 – 20 ans",
      airAir: "12 – 15 ans",
      avantage: "airEau",
    },
    {
      critere: "Entretien annuel",
      airEau: "Obligatoire (contrat)",
      airAir: "Recommandé",
      avantage: "egal",
    },
  ],
};

export default function ComparatifPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "PAC Air-Eau vs Air-Air : Comparatif 2026",
            description: "Comparaison complète pour choisir la meilleure pompe à chaleur en 2026.",
            author: { "@type": "Organization", name: "PAC France" },
            datePublished: "2026-01-20",
            dateModified: "2026-03-01",
          }),
        }}
      />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-brand-900 text-white py-14 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="flex items-center gap-2 text-brand-300 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span>Comparatif PAC</span>
          </div>
          <span className="badge bg-eco-500/20 text-eco-300 border border-eco-500/30 mb-4">
            Comparatif 2026
          </span>
          <h1 className="text-3xl md:text-5xl font-black leading-tight mb-4">
            PAC Air-Eau vs Air-Air :<br />
            <span className="text-eco-400">Laquelle choisir pour économiser 60% ?</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Comparaison complète sur 10 critères : prix, COP, aides, économies réelles.
            Notre verdict clair pour votre logement.
          </p>
        </div>
      </div>

      <div className="container-main max-w-4xl py-10 md:py-16 space-y-12">

        {/* Verdict en haut */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="card bg-eco-50 border-2 border-eco-400 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">💧</span>
              <div>
                <span className="badge bg-eco-500 text-white text-xs mb-1">Recommandé</span>
                <h2 className="text-xl font-black text-slate-800">PAC Air-Eau</h2>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              La référence pour <strong>remplacer une chaudière</strong>. Compatibilité totale avec
              les radiateurs et le plancher chauffant. Aides de l'État maximales (65%).
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-white rounded-lg p-2 text-center">
                <p className="font-black text-eco-700 text-lg">65%</p>
                <p className="text-xs text-slate-400">Aide max.</p>
              </div>
              <div className="bg-white rounded-lg p-2 text-center">
                <p className="font-black text-slate-800 text-lg">COP 4</p>
                <p className="text-xs text-slate-400">Efficacité</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              ✅ Idéale pour : maisons avec radiateurs, remplacement fioul/gaz, surface &gt; 80 m²
            </p>
          </div>

          <div className="card space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">💨</span>
              <div>
                <span className="badge bg-brand-100 text-brand-700 text-xs mb-1">Bon choix</span>
                <h2 className="text-xl font-black text-slate-800">PAC Air-Air</h2>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Plus économique à l'achat. Parfaite pour <strong>chauffer ET climatiser</strong>.
              Installation rapide et moins invasive.
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-slate-50 rounded-lg p-2 text-center">
                <p className="font-black text-brand-700 text-lg">40%</p>
                <p className="text-xs text-slate-400">Aide max.</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-2 text-center">
                <p className="font-black text-slate-800 text-lg">COP 3,5</p>
                <p className="text-xs text-slate-400">Efficacité</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              ✅ Idéale pour : appartements, logements sans réseau hydraulique, budget serré
            </p>
          </div>
        </div>

        {/* Tableau comparatif */}
        <section aria-labelledby="tableau-comparatif">
          <h2 id="tableau-comparatif" className="text-2xl md:text-3xl font-black text-slate-900 mb-6">
            Tableau comparatif complet
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800 text-white">
                  <th className="text-left p-4 font-semibold w-1/3">Critère</th>
                  <th className="text-center p-4 font-semibold">
                    <div className="flex items-center justify-center gap-1.5">
                      <span>💧</span> PAC Air-Eau
                    </div>
                  </th>
                  <th className="text-center p-4 font-semibold">
                    <div className="flex items-center justify-center gap-1.5">
                      <span>💨</span> PAC Air-Air
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARATIF.criteres.map((row, i) => (
                  <tr key={row.critere} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                    <td className="p-4 font-semibold text-slate-700">{row.critere}</td>
                    <td className={`p-4 text-center text-sm ${row.avantage === "airEau" ? "font-bold text-eco-700 bg-eco-50/50" : "text-slate-600"}`}>
                      {row.airEau}
                      {row.avantage === "airEau" && (
                        <span className="ml-1.5 badge bg-eco-100 text-eco-700 text-xs">✓ Avantage</span>
                      )}
                    </td>
                    <td className={`p-4 text-center text-sm ${row.avantage === "airAir" ? "font-bold text-brand-700 bg-brand-50/50" : "text-slate-600"}`}>
                      {row.airAir}
                      {row.avantage === "airAir" && (
                        <span className="ml-1.5 badge bg-brand-100 text-brand-700 text-xs">✓ Avantage</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Conseil expert */}
        <section className="bg-brand-50 border border-brand-200 rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-black text-slate-900 mb-4">
            Notre conseil d&apos;expert
          </h2>
          <div className="prose-sm text-slate-600 space-y-3">
            <p>
              Dans la grande majorité des cas, la <strong>PAC air-eau</strong> est le meilleur choix pour
              une maison individuelle. Pourquoi ? Parce qu'elle s'intègre dans votre réseau de radiateurs
              existant et bénéficie des aides les plus importantes (jusqu'à 65% du coût).
            </p>
            <p>
              La <strong>PAC air-air</strong> reste pertinente pour les appartements, les maisons
              sans réseau hydraulique ou si vous souhaitez principalement climatiser en été.
            </p>
            <p>
              <strong>Règle d'or :</strong> si vous avez des radiateurs et que vous chauffez au fioul
              ou au gaz, la PAC air-eau est presque toujours la meilleure option — financièrement
              et écologiquement.
            </p>
          </div>
        </section>

        {/* Simulateur */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-6 text-center">
            Calculez vos aides selon votre situation
          </h2>
          <SimulateurAides affiliateUrl="/contact" />
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-r from-eco-600 to-eco-700 rounded-2xl p-8 text-white text-center space-y-4">
          <h2 className="text-2xl font-black">Prêt à comparer les devis ?</h2>
          <p className="text-eco-100">Recevez 3 offres d'installateurs RGE et choisissez sereinement.</p>
          <Link href="/contact" className="inline-flex btn-primary bg-white text-eco-700 hover:bg-eco-50 text-base px-8 py-3">
            Obtenir mes devis gratuits →
          </Link>
        </div>
      </div>
    </>
  );
}
