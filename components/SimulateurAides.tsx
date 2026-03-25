"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  calculerAides,
  formatEuro,
  type TypeChauffage,
  type SimulateurResult,
} from "@/lib/simulateur";

const CHAUFFAGE_OPTIONS: { value: TypeChauffage; label: string; icon: string }[] = [
  { value: "fioul",      label: "Fioul (fuel)",         icon: "🛢️" },
  { value: "gaz",        label: "Gaz naturel",          icon: "🔥" },
  { value: "electrique", label: "Électrique (convecteurs)", icon: "⚡" },
  { value: "bois",       label: "Bois / poêle",         icon: "🪵" },
  { value: "autre",      label: "Autre",                icon: "❓" },
];

function ResultCard({
  label,
  value,
  highlight = false,
  sub,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  sub?: string;
}) {
  return (
    <div
      className={`rounded-xl p-4 flex flex-col gap-1 ${
        highlight
          ? "bg-eco-50 border-2 border-eco-400"
          : "bg-slate-50 border border-slate-200"
      }`}
    >
      <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </span>
      <span
        className={`text-2xl font-extrabold ${
          highlight ? "text-eco-700" : "text-slate-800"
        }`}
      >
        {value}
      </span>
      {sub && <span className="text-xs text-slate-400">{sub}</span>}
    </div>
  );
}

function TrancheBadge({ tranche, libelle }: { tranche: string; libelle: string }) {
  const colors: Record<string, string> = {
    tres_modeste:  "bg-eco-100 text-eco-800",
    modeste:       "bg-eco-100 text-eco-800",
    intermediaire: "bg-brand-100 text-brand-800",
    superieur:     "bg-slate-100 text-slate-700",
  };
  return (
    <span className={`badge text-sm font-semibold ${colors[tranche] ?? "bg-slate-100 text-slate-700"}`}>
      Foyer {libelle}
    </span>
  );
}

export default function SimulateurAides({ affiliateUrl = "/contact" }: { affiliateUrl?: string }) {
  const [surface, setSurface] = useState<string>("100");
  const [typeChauffage, setTypeChauffage] = useState<TypeChauffage>("gaz");
  const [revenuFiscal, setRevenuFiscal] = useState<string>("35000");
  const [nbPersonnes, setNbPersonnes] = useState<string>("2");
  const [result, setResult] = useState<SimulateurResult | null>(null);
  const [step, setStep] = useState<"form" | "result">("form");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = useCallback(() => {
    const errs: Record<string, string> = {};
    const s = Number(surface);
    const r = Number(revenuFiscal);
    const n = Number(nbPersonnes);
    if (!s || s < 20 || s > 500) errs.surface = "Surface entre 20 et 500 m²";
    if (!r || r < 0) errs.revenu = "Revenu fiscal invalide";
    if (!n || n < 1 || n > 10) errs.nb = "Entre 1 et 10 personnes";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [surface, revenuFiscal, nbPersonnes]);

  const handleCalculer = () => {
    if (!validate()) return;
    const res = calculerAides({
      surface: Number(surface),
      typeChauffage,
      revenuFiscal: Number(revenuFiscal),
      nbPersonnes: Number(nbPersonnes),
    });
    setResult(res);
    setStep("result");
    // Scroll doux vers les résultats
    setTimeout(() => {
      document.getElementById("simulateur-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleReset = () => {
    setStep("form");
    setResult(null);
    document.getElementById("simulateur-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="simulateur"
      aria-label="Simulateur d'aides MaPrimeRénov' 2026"
      className="bg-gradient-to-br from-brand-50 via-white to-eco-50 rounded-3xl shadow-xl border border-brand-100 overflow-hidden"
    >
      {/* Header simulateur */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-8 text-white text-center">
        <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-3">
          <span>🏆</span> Simulateur officieux MaPrimeRénov' 2026
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
          Calculez vos aides en 30 secondes
        </h2>
        <p className="text-brand-100 max-w-lg mx-auto text-sm md:text-base">
          Estimation personnalisée basée sur votre situation. Résultats immédiats et gratuits.
        </p>
      </div>

      <div className="p-6 md:p-8">
        {/* ── FORMULAIRE ── */}
        {step === "form" && (
          <form
            id="simulateur-form"
            onSubmit={(e) => { e.preventDefault(); handleCalculer(); }}
            className="space-y-6"
            noValidate
          >
            {/* Surface */}
            <div>
              <label htmlFor="surface" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Surface habitable de votre logement
                <span className="text-brand-600 ml-1">*</span>
              </label>
              <div className="relative">
                <input
                  id="surface"
                  type="number"
                  min="20"
                  max="500"
                  inputMode="numeric"
                  value={surface}
                  onChange={(e) => setSurface(e.target.value)}
                  placeholder="100"
                  className={`input-field pr-12 ${errors.surface ? "border-red-400 focus:border-red-400" : ""}`}
                  aria-describedby={errors.surface ? "surface-error" : undefined}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">
                  m²
                </span>
              </div>
              {errors.surface && (
                <p id="surface-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.surface}
                </p>
              )}
              {/* Slider visuel */}
              <input
                type="range"
                min="20"
                max="300"
                value={Math.min(Number(surface) || 100, 300)}
                onChange={(e) => setSurface(e.target.value)}
                className="w-full mt-2 accent-brand-600"
                aria-hidden="true"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-0.5">
                <span>20 m²</span><span>150 m²</span><span>300 m²</span>
              </div>
            </div>

            {/* Type de chauffage */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Votre chauffage actuel <span className="text-brand-600">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5" role="radiogroup">
                {CHAUFFAGE_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium select-none ${
                      typeChauffage === opt.value
                        ? "border-brand-500 bg-brand-50 text-brand-700 shadow-sm"
                        : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:bg-brand-50/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="chauffage"
                      value={opt.value}
                      checked={typeChauffage === opt.value}
                      onChange={() => setTypeChauffage(opt.value)}
                      className="sr-only"
                    />
                    <span className="text-base flex-shrink-0">{opt.icon}</span>
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Revenu fiscal & nb personnes côte à côte */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="revenu" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Revenu fiscal de référence <span className="text-brand-600">*</span>
                </label>
                <div className="relative">
                  <input
                    id="revenu"
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={revenuFiscal}
                    onChange={(e) => setRevenuFiscal(e.target.value)}
                    placeholder="35 000"
                    className={`input-field pr-8 ${errors.revenu ? "border-red-400" : ""}`}
                    aria-describedby="revenu-hint"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">€</span>
                </div>
                <p id="revenu-hint" className="text-xs text-slate-400 mt-1">
                  Ligne 1DQ ou 1BH de votre avis d'imposition
                </p>
                {errors.revenu && <p role="alert" className="text-red-500 text-sm mt-1">{errors.revenu}</p>}
              </div>

              <div>
                <label htmlFor="nbPersonnes" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Personnes dans le foyer <span className="text-brand-600">*</span>
                </label>
                <div className="relative">
                  <select
                    id="nbPersonnes"
                    value={nbPersonnes}
                    onChange={(e) => setNbPersonnes(e.target.value)}
                    className="select-field bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_12px_center] bg-[length:16px_16px]"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>{n} personne{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* CTA Calculer */}
            <button type="submit" className="btn-primary w-full text-base py-4 text-lg">
              <span>⚡</span>
              Calculer mes aides gratuitement
            </button>

            <p className="text-center text-xs text-slate-400">
              Résultats estimatifs. Seule l&apos;ANAH peut valider votre dossier officiel.
            </p>
          </form>
        )}

        {/* ── RÉSULTATS ── */}
        {step === "result" && result && (
          <div id="simulateur-result" className="space-y-6 animate-fade-up">
            {/* Headline résultat */}
            <div className="text-center space-y-2">
              <TrancheBadge tranche={result.tranche} libelle={result.libelleTranche} />
              <h3 className="text-2xl font-extrabold text-slate-800">
                Vous pouvez bénéficier de
              </h3>
              <p className="text-5xl font-black text-eco-600">
                {formatEuro(result.totalAides)}
              </p>
              <p className="text-slate-500 text-sm">
                d'aides cumulées pour votre pompe à chaleur
              </p>
            </div>

            {/* Détail des aides */}
            <div className="bg-slate-50 rounded-2xl p-4 space-y-3 border border-slate-200">
              <h4 className="font-semibold text-slate-700 text-sm uppercase tracking-wide">
                Détail des aides disponibles
              </h4>

              {[
                {
                  label: "MaPrimeRénov' 2026",
                  value: result.maPrimeRenov,
                  color: "text-eco-700",
                  icon: "🏛️",
                  desc: `Tranche ${result.libelleTranche}`,
                },
                {
                  label: "Primes CEE (énergie)",
                  value: result.cee,
                  color: "text-brand-700",
                  icon: "⚡",
                  desc: "Certificats d'Économies d'Énergie",
                },
                {
                  label: "Gain TVA 5,5%",
                  value: result.tvaReduite,
                  color: "text-brand-600",
                  icon: "📄",
                  desc: "vs TVA standard 20%",
                },
                ...(result.bonusFioul > 0
                  ? [{
                      label: "Bonus sortie fioul/gaz",
                      value: result.bonusFioul,
                      color: "text-orange-600",
                      icon: "🎯",
                      desc: "Aide exceptionnelle 2026",
                    }]
                  : []),
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3 py-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{item.label}</p>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                  <span className={`font-bold text-base whitespace-nowrap ${item.color}`}>
                    + {formatEuro(item.value)}
                  </span>
                </div>
              ))}

              <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                <span className="font-bold text-slate-700">Total aides</span>
                <span className="font-black text-xl text-eco-700">{formatEuro(result.totalAides)}</span>
              </div>
            </div>

            {/* Grille résumé */}
            <div className="grid grid-cols-2 gap-3">
              <ResultCard
                label="Prix PAC estimé"
                value={`${formatEuro(result.prixPACEstime.min)} – ${formatEuro(result.prixPACEstime.max)}`}
                sub="Fourniture + pose"
              />
              <ResultCard
                label="Reste à charge"
                value={`${formatEuro(result.resteACharge.min)} – ${formatEuro(result.resteACharge.max)}`}
                highlight
                sub="Après toutes aides"
              />
              <ResultCard
                label="Économies / an"
                value={`~${formatEuro(result.economieChauffage.par_an)}`}
                sub="Sur votre facture chauffage"
              />
              <ResultCard
                label="Retour investissement"
                value={`~${result.economieChauffage.retour_investissement} ans`}
                sub="Avec les aides déduites"
              />
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700 flex gap-2">
              <span className="flex-shrink-0">ℹ️</span>
              <span>
                Estimation indicative. Les montants définitifs dépendent de votre dossier ANAH,
                de l'installateur RGE choisi et des conditions 2026. Un devis professionnel est indispensable.
              </span>
            </div>

            {/* CTA Principal */}
            <div className="space-y-3">
              <Link
                href={affiliateUrl}
                className="btn-eco w-full text-lg py-4 rounded-2xl shadow-lg shadow-eco-200 hover:shadow-eco-300 transition-all"
              >
                <span>📋</span>
                Recevoir mon devis gratuit
              </Link>
              <p className="text-center text-xs text-slate-400">
                3 devis d'installateurs RGE certifiés · Réponse sous 48h · Sans engagement
              </p>
            </div>

            {/* Recommencer */}
            <button
              onClick={handleReset}
              className="w-full text-sm text-slate-400 hover:text-slate-600 underline transition-colors py-1"
            >
              ↩ Modifier mes informations
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
