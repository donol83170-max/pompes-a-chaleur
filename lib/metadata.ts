import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pompe-a-chaleur-france.fr";
const SITE_NAME = "PAC France – Pompes à Chaleur 2026";
const DEFAULT_DESCRIPTION =
  "Comparez les prix des pompes à chaleur, calculez vos aides MaPrimeRénov' 2026 et recevez votre devis gratuit en 48h. Guide complet PAC air-eau, air-air et géothermique.";

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  keywords = [],
  ogImage,
}: {
  title: string;
  description?: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = ogImage ?? `${SITE_URL}/og/default.png`;

  return {
    title: {
      absolute: `${title} | ${SITE_NAME}`,
    },
    description,
    keywords: [
      "pompe à chaleur",
      "PAC air eau",
      "prix pompe à chaleur air eau",
      "aides état PAC 2026",
      "MaPrimeRénov 2026",
      "devis pompe à chaleur",
      ...keywords,
    ],
    authors: [{ name: "PAC France" }],
    creator: "PAC France",
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1 },
    },
  };
}

// ── Métadonnées des pages statiques ────────────────────────────────────────────

export const homeMetadata = buildMetadata({
  title: "Prix Pompe à Chaleur Air Eau & Aides État 2026",
  description:
    "Simulez vos aides MaPrimeRénov' 2026, comparez les prix des pompes à chaleur air-eau (8 000 € à 18 000 €) et recevez votre devis gratuit. Économisez jusqu'à 60% sur votre facture.",
  path: "/",
  keywords: ["simulateur aides PAC", "devis gratuit pompe à chaleur"],
});

export const guideMetadata = buildMetadata({
  title: "Pompe à Chaleur 2026 : Prix, Aides et Rentabilité – Guide Complet",
  description:
    "Tout savoir sur les pompes à chaleur en 2026 : prix d'achat, coût d'installation, aides MaPrimeRénov', CEE, TVA 5,5 % et retour sur investissement. Guide expert mis à jour.",
  path: "/guide-pompe-a-chaleur",
  keywords: [
    "guide pompe à chaleur 2026",
    "rentabilité PAC",
    "coût installation PAC",
    "MaPrimeRénov PAC",
  ],
});

export const comparatifMetadata = buildMetadata({
  title: "PAC Air-Eau vs Air-Air : Comparatif 2026 – Économisez 60% sur votre facture",
  description:
    "Comparaison complète PAC air-eau vs air-air : coûts, COP, économies réelles, aides disponibles. Découvrez laquelle correspond à votre logement et budget.",
  path: "/comparatif-pac-air-eau-air-air",
  keywords: [
    "PAC air eau vs air air",
    "comparatif pompe à chaleur",
    "meilleure pompe à chaleur",
    "différence PAC air eau air air",
  ],
});

export function buildRegionMetadata(region: string, ville?: string): Metadata {
  const lieu = ville ?? region;
  const isVille = !!ville;
  const pathSegment = isVille
    ? `/installateur/${region.toLowerCase().replace(/\s+/g, "-")}/${ville.toLowerCase().replace(/\s+/g, "-")}`
    : `/installateur/${region.toLowerCase().replace(/\s+/g, "-")}`;

  return buildMetadata({
    title: isVille
      ? `Installateur PAC RGE à ${lieu} – Devis Gratuit Pompe à Chaleur 2026`
      : `Installateur PAC RGE en ${lieu} – Devis Gratuit Pompe à Chaleur 2026`,
    description: isVille
      ? `${lieu} : trouvez un installateur RGE certifié pour votre pompe à chaleur. 3 devis gratuits sous 48h, aides MaPrimeRénov' 2026 incluses. Intervention rapide dans toute la région ${region}.`
      : `Trouvez un installateur RGE certifié pour votre pompe à chaleur en ${lieu}. Obtenez 3 devis gratuits sous 48h et profitez des aides MaPrimeRénov' 2026 + CEE. Jusqu'à 65% de subvention.`,
    path: pathSegment,
    keywords: [
      `installateur pompe à chaleur ${lieu}`,
      `PAC RGE ${lieu}`,
      `devis pompe à chaleur ${lieu}`,
      `chauffagiste RGE ${region}`,
      `pompe chaleur prix ${lieu}`,
      `MaPrimeRénov ${lieu}`,
    ],
  });
}

// ── Métadonnées pages "pépites" ────────────────────────────────────────────────

export const comparatifGranulesMetadata = buildMetadata({
  title: "Pompe à Chaleur Air-Eau vs Chaudière Granulés 2026 – Comparatif Complet",
  description:
    "PAC air-eau ou chaudière à granulés ? Comparatif sur 10 critères : prix, aides, économies, entretien, confort. Notre verdict clair pour faire le bon choix en 2026.",
  path: "/pac-air-eau-vs-chaudiere-granules",
  keywords: [
    "pompe à chaleur air eau vs chaudière granulés",
    "PAC ou granulés bois",
    "comparatif PAC granulés 2026",
    "chaudière granulés ou PAC air eau",
  ],
});

export const resteAChargeMetadata = buildMetadata({
  title: "Reste à Charge Pompe à Chaleur 1 Euro 2026 – Qui Peut en Bénéficier ?",
  description:
    "La pompe à chaleur à 1 euro existe-t-elle en 2026 ? Conditions, montants réels par tranche de revenus, démarches. Tout savoir sur le reste à charge PAC avec MaPrimeRénov'.",
  path: "/reste-a-charge-pompe-a-chaleur-1-euro-2026",
  keywords: [
    "reste à charge pompe à chaleur 1 euro 2026",
    "PAC gratuite ménages modestes",
    "reste à charge PAC MaPrimeRénov",
    "pompe chaleur combien reste à payer",
    "financement PAC 2026",
  ],
});
