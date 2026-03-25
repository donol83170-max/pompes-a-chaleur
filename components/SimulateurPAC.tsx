"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TrancheRevenu = "tres_modeste" | "modeste" | "intermediaire" | "superieur";

interface Tranche {
  id: TrancheRevenu;
  label: string;
  sublabel: string;
  color: string;
  selectedColor: string;
  icon: string;
  // Taux MaPrimeRénov' appliqué sur le coût PAC plafonné à 20 000 €
  taux: number;
}

interface ResultatAides {
  maPrime: number;
  cee: number;
  total: number;
  resteACharge: number;
  economiePct: number; // % du coût couvert par les aides
  annuitesRetour: number;
}

// ─── Constantes ───────────────────────────────────────────────────────────────

const TRANCHES: Tranche[] = [
  {
    id: "tres_modeste",
    label: "Très Modestes",
    sublabel: "< 17 009 € / an",
    color: "border-emerald-300 bg-emerald-50 text-emerald-800",
    selectedColor: "border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-200",
    icon: "🟢",
    taux: 0.65,
  },
  {
    id: "modeste",
    label: "Modestes",
    sublabel: "< 21 805 € / an",
    color: "border-blue-300 bg-blue-50 text-blue-800",
    selectedColor: "border-blue-500 bg-blue-500 text-white shadow-lg shadow-blue-200",
    icon: "🔵",
    taux: 0.50,
  },
  {
    id: "intermediaire",
    label: "Intermédiaires",
    sublabel: "< 30 549 € / an",
    color: "border-violet-300 bg-violet-50 text-violet-800",
    selectedColor: "border-violet-500 bg-violet-500 text-white shadow-lg shadow-violet-200",
    icon: "🟣",
    taux: 0.40,
  },
  {
    id: "superieur",
    label: "Supérieurs",
    sublabel: "≥ 30 549 € / an",
    color: "border-slate-300 bg-slate-50 text-slate-700",
    selectedColor: "border-slate-600 bg-slate-600 text-white shadow-lg shadow-slate-200",
    icon: "⚪",
    taux: 0.20,
  },
];

const CEE_FIXE = 1000; // Prime CEE estimée fixe

/** Estime le prix PAC + pose selon la surface (en m²). */
function estimerPrixPAC(surface: number): number {
  if (surface <= 80)  return 10_500;
  if (surface <= 120) return 13_000;
  if (surface <= 160) return 15_500;
  if (surface <= 200) return 17_500;
  return 19_500;
}

/** Estime l'économie annuelle chauffage vs fioul/gaz (surface × 14 €/m²/an × 50%). */
function estimerEconomieAnnuelle(surface: number): number {
  return Math.round(surface * 14 * 0.50);
}

function calculer(surface: number, tranche: Tranche): ResultatAides {
  const prixPAC = estimerPrixPAC(surface);
  const assiette = Math.min(prixPAC, 20_000);
  const maPrime = Math.round(assiette * tranche.taux);
  const total = maPrime + CEE_FIXE;
  const resteACharge = Math.max(prixPAC - total, 0);
  const economiePct = Math.round((total / prixPAC) * 100);
  const econAnnuelle = estimerEconomieAnnuelle(surface);
  const annuitesRetour =
    econAnnuelle > 0 ? Math.round((resteACharge / econAnnuelle) * 10) / 10 : 0;

  return { maPrime, cee: CEE_FIXE, total, resteACharge, economiePct, annuitesRetour };
}

function formatEuro(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

// ─── Hook : compteur animé ────────────────────────────────────────────────────

function useCountUp(target: number, duration = 900): number {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const fromRef = useRef(0);

  useEffect(() => {
    fromRef.current = current;
    startRef.current = null;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const step = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Easing : ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(fromRef.current + (target - fromRef.current) * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return current;
}

// ─── Sous-composants ─────────────────────────────────────────────────────────

function ProgressBar({ pct, label }: { pct: number; label: string }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setDisplayed(pct), 80);
    return () => clearTimeout(t);
  }, [pct]);

  const color =
    pct >= 60
      ? "from-emerald-400 to-emerald-500"
      : pct >= 40
      ? "from-blue-400 to-blue-500"
      : "from-violet-400 to-violet-500";

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm font-medium text-slate-600">
        <span>{label}</span>
        <span className="font-bold text-slate-800">{displayed}%</span>
      </div>
      <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700 ease-out`}
          style={{ width: `${displayed}%` }}
          role="progressbar"
          aria-valuenow={displayed}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
        />
      </div>
    </div>
  );
}

function TrancheCard({
  tranche,
  selected,
  onSelect,
}: {
  tranche: Tranche;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`
        relative flex flex-col gap-0.5 p-3 rounded-xl border-2 text-left
        transition-all duration-200 cursor-pointer select-none
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500
        ${selected ? tranche.selectedColor : `${tranche.color} hover:brightness-95`}
      `}
    >
      {selected && (
        <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-white/30 flex items-center justify-center text-[10px]">
          ✓
        </span>
      )}
      <span className="text-base leading-none">{tranche.icon}</span>
      <span className="font-bold text-sm leading-tight mt-1">{tranche.label}</span>
      <span className={`text-[11px] leading-tight ${selected ? "text-white/80" : "opacity-60"}`}>
        {tranche.sublabel}
      </span>
      <span className={`text-xs font-extrabold mt-1.5 ${selected ? "text-white" : "text-slate-700"}`}>
        {Math.round(tranche.taux * 100)}% pris en charge
      </span>
    </button>
  );
}

// ─── Composant principal ──────────────────────────────────────────────────────

export default function SimulateurPAC({
  affiliateUrl = "/contact",
}: {
  /** URL du lien d'affilié ou de la page de devis */
  affiliateUrl?: string;
}) {
  const [surface, setSurface] = useState(100);
  const [trancheId, setTrancheId] = useState<TrancheRevenu>("modeste");
  const [calculated, setCalculated] = useState(false);
  const [result, setResult] = useState<ResultatAides | null>(null);

  const tranche = TRANCHES.find((t) => t.id === trancheId)!;

  // Recalcul à la volée dès que les paramètres changent
  useEffect(() => {
    if (calculated) {
      setResult(calculer(surface, tranche));
    }
  }, [surface, tranche, calculated]);

  const handleCalculer = useCallback(() => {
    setResult(calculer(surface, tranche));
    setCalculated(true);
    setTimeout(() => {
      document.getElementById("simPAC-result")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }, [surface, tranche]);

  // Compteurs animés
  const animatedTotal    = useCountUp(result?.total ?? 0);
  const animatedMaPrime  = useCountUp(result?.maPrime ?? 0);
  const animatedReste    = useCountUp(result?.resteACharge ?? 0);

  const prixPAC = estimerPrixPAC(surface);

  return (
    <section
      aria-label="Simulateur PAC – Calcul d'aides MaPrimeRénov' 2026"
      className="rounded-3xl overflow-hidden shadow-2xl border border-blue-100 max-w-2xl mx-auto"
    >
      {/* ── Header dégradé bleu ── */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-6 py-8 text-white">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">⚡</span>
          <span className="text-sm font-semibold bg-white/20 rounded-full px-3 py-0.5">
            Résultats instantanés
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-black leading-tight mt-2">
          Simulateur PAC<br />
          <span className="text-blue-200">MaPrimeRénov' 2026</span>
        </h2>
        <p className="text-blue-100 text-sm mt-2 max-w-sm">
          Entrez votre surface et vos revenus. Obtenez votre estimation personnalisée en 15 secondes.
        </p>

        {/* Chips stats */}
        <div className="flex flex-wrap gap-2 mt-4 text-xs">
          {["Jusqu'à 65% de subvention", "CEE inclus", "Sans inscription"].map((c) => (
            <span key={c} className="bg-white/15 border border-white/25 rounded-full px-3 py-1">
              ✓ {c}
            </span>
          ))}
        </div>
      </div>

      {/* ── Corps du formulaire ── */}
      <div className="bg-white px-6 py-7 space-y-7">

        {/* Slider surface */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label htmlFor="pac-surface" className="font-bold text-slate-800 text-sm">
              Surface de votre logement
            </label>
            <div className="bg-blue-600 text-white font-black text-lg rounded-xl px-4 py-1 leading-tight tabular-nums">
              {surface} m²
            </div>
          </div>

          <input
            id="pac-surface"
            type="range"
            min={50}
            max={250}
            step={5}
            value={surface}
            onChange={(e) => setSurface(Number(e.target.value))}
            className="w-full h-2 rounded-full accent-blue-600 cursor-pointer"
            aria-valuetext={`${surface} mètres carrés`}
          />

          <div className="flex justify-between text-xs text-slate-400 mt-1.5 select-none">
            <span>50 m²</span>
            <span>150 m²</span>
            <span>250 m²</span>
          </div>

          {/* Prix PAC estimé sous le slider */}
          <p className="text-center text-xs text-slate-500 mt-2">
            Prix PAC estimé pour {surface} m² :{" "}
            <strong className="text-slate-700">{formatEuro(prixPAC)}</strong>
          </p>
        </div>

        {/* Sélection des tranches */}
        <div>
          <p className="font-bold text-slate-800 text-sm mb-3">
            Votre tranche de revenus fiscaux
            <span className="text-blue-600 ml-1">*</span>
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {TRANCHES.map((t) => (
              <TrancheCard
                key={t.id}
                tranche={t}
                selected={trancheId === t.id}
                onSelect={() => setTrancheId(t.id)}
              />
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            * Revenus du foyer fiscal (ligne 1DQ de votre avis d'imposition). Ménage 1 personne, hors IDF.
          </p>
        </div>

        {/* Bouton Calculer */}
        {!calculated && (
          <button
            type="button"
            onClick={handleCalculer}
            className="
              w-full py-4 rounded-2xl font-extrabold text-base text-white
              bg-gradient-to-r from-blue-600 to-blue-700
              hover:from-blue-700 hover:to-blue-800
              active:scale-[0.98] transition-all duration-200
              shadow-lg shadow-blue-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
            "
          >
            ⚡ Calculer mes aides gratuitement
          </button>
        )}
      </div>

      {/* ── Résultats ── */}
      {calculated && result && (
        <div
          id="simPAC-result"
          className="bg-gradient-to-b from-slate-50 to-white px-6 py-7 space-y-6 border-t border-slate-100"
        >
          {/* Titre résultat */}
          <div className="text-center space-y-1">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Estimation personnalisée — {tranche.label}
            </p>
            <h3 className="text-2xl font-black text-slate-800">
              Vous pouvez recevoir
            </h3>
          </div>

          {/* Montant total animé — hero chiffre */}
          <div className="text-center">
            <div
              aria-live="polite"
              aria-label={`Total des aides estimées : ${formatEuro(result.total)}`}
              className="inline-block"
            >
              <span className="text-6xl md:text-7xl font-black tabular-nums text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 leading-none">
                {formatEuro(animatedTotal)}
              </span>
            </div>
            <p className="text-slate-500 text-sm mt-1">d'aides cumulées estimées</p>
          </div>

          {/* Détail aides */}
          <div className="grid grid-cols-2 gap-3">
            {/* MaPrimeRénov' */}
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4 text-center space-y-0.5">
              <p className="text-xs text-blue-500 font-medium uppercase tracking-wide">
                🏛️ MaPrimeRénov'
              </p>
              <p
                aria-live="polite"
                className="text-2xl font-black text-blue-700 tabular-nums"
              >
                {formatEuro(animatedMaPrime)}
              </p>
              <p className="text-[11px] text-blue-400">
                {Math.round(tranche.taux * 100)}% du coût éligible
              </p>
            </div>

            {/* Prime CEE */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-0.5">
              <p className="text-xs text-emerald-500 font-medium uppercase tracking-wide">
                ⚡ Prime CEE
              </p>
              <p className="text-2xl font-black text-emerald-700 tabular-nums">
                {formatEuro(CEE_FIXE)}
              </p>
              <p className="text-[11px] text-emerald-400">Certificats d'Économies</p>
            </div>

            {/* Reste à charge */}
            <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 text-center space-y-0.5 col-span-2">
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">
                💳 Reste à charge estimé
              </p>
              <p
                aria-live="polite"
                className="text-3xl font-black text-slate-800 tabular-nums"
              >
                {formatEuro(animatedReste)}
              </p>
              <p className="text-[11px] text-slate-400">
                Après déduction des aides (sur {formatEuro(prixPAC)} estimés)
              </p>
            </div>
          </div>

          {/* Barre de progression rentabilité */}
          <div className="space-y-3 bg-white rounded-2xl border border-slate-100 p-4">
            <h4 className="font-bold text-slate-700 text-sm">
              📊 Indicateurs de rentabilité
            </h4>
            <ProgressBar
              pct={result.economiePct}
              label="Couverture par les aides"
            />
            <ProgressBar
              pct={Math.min(
                Math.round((estimerEconomieAnnuelle(surface) / (prixPAC * 0.08)) * 100),
                100
              )}
              label="Potentiel d'économies annuelles"
            />
            <ProgressBar
              pct={Math.max(0, Math.round(100 - result.annuitesRetour * 8))}
              label="Score de rentabilité globale"
            />

            <div className="flex items-center justify-between pt-1 text-sm border-t border-slate-100 mt-2">
              <span className="text-slate-500">Économies estimées / an</span>
              <span className="font-bold text-emerald-600">
                ~{formatEuro(estimerEconomieAnnuelle(surface))}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Retour sur investissement</span>
              <span className="font-bold text-blue-600">
                ~{result.annuitesRetour} ans
              </span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="flex gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
            <span className="flex-shrink-0 text-base">ℹ️</span>
            <span>
              Estimation indicative basée sur les barèmes ANAH 2026. Seul un dossier officiel
              validé par l'ANAH détermine les montants définitifs. TVA 5,5% et bonus fioul/gaz
              non inclus dans ce calcul simplifié.
            </span>
          </div>

          {/* ── CTA Principal ── */}
          <div className="space-y-3 pt-1">
            <a
              href={affiliateUrl}
              className="
                group flex items-center justify-center gap-3
                w-full py-5 px-6 rounded-2xl
                bg-orange-500 hover:bg-orange-600 active:bg-orange-700
                text-white font-extrabold text-lg
                shadow-xl shadow-orange-200 hover:shadow-orange-300
                active:scale-[0.98] transition-all duration-200
                focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400 focus-visible:ring-offset-2
              "
              aria-label="Vérifier mon éligibilité et recevoir 3 devis gratuits"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">📋</span>
              <span className="leading-tight text-center">
                Vérifier mon éligibilité<br />
                <span className="text-orange-100 text-base font-semibold">
                  et recevoir 3 devis gratuits
                </span>
              </span>
              <span className="text-xl opacity-80 group-hover:translate-x-1 transition-transform">→</span>
            </a>

            {/* Micro-réassurances sous le CTA */}
            <div className="grid grid-cols-3 gap-2 text-center text-[11px] text-slate-400">
              {[
                { icon: "🔒", text: "100% gratuit" },
                { icon: "⚡", text: "Réponse 48h" },
                { icon: "🏆", text: "Installateurs RGE" },
              ].map((r) => (
                <div key={r.text} className="flex flex-col items-center gap-0.5">
                  <span className="text-base">{r.icon}</span>
                  <span>{r.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bouton recalculer */}
          <button
            type="button"
            onClick={() => {
              setCalculated(false);
              setResult(null);
              document
                .querySelector<HTMLElement>("[aria-label='Simulateur PAC – Calcul d\\'aides MaPrimeRénov\\' 2026']")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="w-full text-xs text-slate-400 hover:text-slate-600 underline transition-colors py-1"
          >
            ↩ Modifier mes paramètres
          </button>
        </div>
      )}
    </section>
  );
}
