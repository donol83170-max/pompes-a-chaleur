/**
 * Calcul estimatif des aides MaPrimeRénov' 2026 pour une PAC air-eau.
 * Valeurs indicatives basées sur les barèmes officiels 2025 et les
 * projections 2026 (ANAH). À titre informatif uniquement.
 */

export type TypeChauffage =
  | "gaz"
  | "fioul"
  | "electrique"
  | "bois"
  | "autre";

export type TrancheRevenu =
  | "tres_modeste"   // < 21 805 € (1 pers. IdF)
  | "modeste"        // < 27 506 €
  | "intermediaire"  // < 38 184 €
  | "superieur";     // Au-dessus

export interface SimulateurInput {
  surface: number;          // m²
  typeChauffage: TypeChauffage;
  revenuFiscal: number;     // € annuel
  nbPersonnes: number;
}

export interface SimulateurResult {
  tranche: TrancheRevenu;
  libelleTranche: string;
  couleurTranche: string;
  prixPACEstime: { min: number; max: number };
  maPrimeRenov: number;
  cee: number;           // Certificats d'Économies d'Énergie
  tvaReduite: number;    // Gain TVA 5,5% vs 20%
  totalAides: number;
  resteACharge: { min: number; max: number };
  economieChauffage: { par_an: number; retour_investissement: number };
  bonusFioul: number;    // Bonus sortie fioul
}

// Plafonds de ressources 2026 (ménage 1 personne hors IdF) – estimation
const PLAFONDS: Record<number, Record<TrancheRevenu, number>> = {
  1: { tres_modeste: 17009, modeste: 21805, intermediaire: 30549, superieur: Infinity },
  2: { tres_modeste: 24875, modeste: 31932, intermediaire: 44907, superieur: Infinity },
  3: { tres_modeste: 29917, modeste: 38384, intermediaire: 54000, superieur: Infinity },
  4: { tres_modeste: 35000, modeste: 44907, intermediaire: 63000, superieur: Infinity },
  5: { tres_modeste: 40039, modeste: 51281, intermediaire: 72000, superieur: Infinity },
};

// Taux MaPrimeRénov' PAC air-eau (% du coût total, plafonné à 20 000 €)
const TAUX_MAPRIME: Record<TrancheRevenu, number> = {
  tres_modeste:  0.65,
  modeste:       0.50,
  intermediaire: 0.40,
  superieur:     0.20,
};

// Forfait CEE moyen marché PAC air-eau (€)
const CEE_PAC: Record<TrancheRevenu, number> = {
  tres_modeste:  1800,
  modeste:       1500,
  intermediaire: 1000,
  superieur:     600,
};

// Bonus sortie de fioul/gaz 2026
const BONUS_FIOUL = 1500;

function getTrancheRevenu(revenu: number, nbPersonnes: number): TrancheRevenu {
  const pers = Math.min(Math.max(nbPersonnes, 1), 5);
  const plafonds = PLAFONDS[pers];

  if (revenu <= plafonds.tres_modeste) return "tres_modeste";
  if (revenu <= plafonds.modeste) return "modeste";
  if (revenu <= plafonds.intermediaire) return "intermediaire";
  return "superieur";
}

const LIBELLES_TRANCHE: Record<TrancheRevenu, string> = {
  tres_modeste:  "Très modeste",
  modeste:       "Modeste",
  intermediaire: "Intermédiaire",
  superieur:     "Supérieur",
};

const COULEURS_TRANCHE: Record<TrancheRevenu, string> = {
  tres_modeste:  "eco",
  modeste:       "eco",
  intermediaire: "brand",
  superieur:     "slate",
};

export function calculerAides(input: SimulateurInput): SimulateurResult {
  const { surface, typeChauffage, revenuFiscal, nbPersonnes } = input;

  // 1. Tranche de revenu
  const tranche = getTrancheRevenu(revenuFiscal, nbPersonnes);

  // 2. Estimation prix PAC + pose selon surface
  const prixBase = surface <= 80 ? 10000 : surface <= 120 ? 13000 : 16000;
  const prixMin = prixBase - 1500;
  const prixMax = prixBase + 2500;
  const prixMoyen = prixBase + 500;

  // 3. MaPrimeRénov' (plafonné à 20 000 €)
  const assiette = Math.min(prixMoyen, 20000);
  const maPrimeRenov = Math.round(assiette * TAUX_MAPRIME[tranche]);

  // 4. CEE
  const cee = CEE_PAC[tranche];

  // 5. TVA réduite 5,5% (gain vs 20%)
  const gainTVA = Math.round(prixMoyen * (0.20 - 0.055));

  // 6. Bonus fioul/gaz
  const bonusFioul =
    typeChauffage === "fioul" || typeChauffage === "gaz" ? BONUS_FIOUL : 0;

  // 7. Total aides
  const totalAides = maPrimeRenov + cee + gainTVA + bonusFioul;

  // 8. Reste à charge
  const resteMin = Math.max(prixMin - totalAides, 0);
  const resteMax = Math.max(prixMax - totalAides, 0);

  // 9. Économies annuelles (estimation selon chauffage remplacé)
  const economiePct: Record<TypeChauffage, number> = {
    fioul: 0.60,
    gaz: 0.45,
    electrique: 0.35,
    bois: 0.20,
    autre: 0.30,
  };
  // Coût chauffage moyen annuel estimé selon surface
  const coutChauffageAnnuel = surface * 12; // ~12€/m² estimation France
  const economieChauffageAnnuelle = Math.round(
    coutChauffageAnnuel * economiePct[typeChauffage]
  );
  const retourInvestissement =
    economieChauffageAnnuelle > 0
      ? Math.round(((prixMoyen - totalAides) / economieChauffageAnnuelle) * 10) / 10
      : 0;

  return {
    tranche,
    libelleTranche: LIBELLES_TRANCHE[tranche],
    couleurTranche: COULEURS_TRANCHE[tranche],
    prixPACEstime: { min: prixMin, max: prixMax },
    maPrimeRenov,
    cee,
    tvaReduite: gainTVA,
    totalAides,
    resteACharge: { min: resteMin, max: resteMax },
    economieChauffage: {
      par_an: economieChauffageAnnuelle,
      retour_investissement: retourInvestissement,
    },
    bonusFioul,
  };
}

export function formatEuro(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}
