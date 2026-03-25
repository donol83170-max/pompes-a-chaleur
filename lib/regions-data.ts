/**
 * Base de données des régions et villes pour les pages géo-ciblées.
 * Chaque entrée génère une URL /installateur/[region] et des pages villes
 * /installateur/[region]/[ville] (extensible).
 */

export interface VilleData {
  nom: string;
  slug: string;
  nbInstallateurs: number;
  codePostaux: string[];
  population: number; // habitants (ordre de grandeur)
  specificiteLocale?: string;
}

export interface RegionData {
  nom: string;
  slug: string;
  nomCourt: string;
  nbInstallateurs: number;
  delaiMoyen: string;
  aidesLocales?: {
    nom: string;
    montant: string;
    url?: string;
  };
  climat: string;
  descriptionLocale: string;
  conseillLocal: string;
  villes: VilleData[];
  // Stats SEO
  economieAnnuelleMoyenne: string;
  nbDossiersMaPrime2025: string; // données indicatives
}

export const REGIONS: Record<string, RegionData> = {
  "ile-de-france": {
    nom: "Île-de-France",
    slug: "ile-de-france",
    nomCourt: "IDF",
    nbInstallateurs: 147,
    delaiMoyen: "2 à 4 semaines",
    aidesLocales: {
      nom: "Île-de-France Énergie",
      montant: "jusqu'à 2 000 €",
      url: "https://www.iledefrance-energies.fr",
    },
    climat: "Océanique dégradé — hivers froids (~3°C), étés chauds",
    descriptionLocale:
      "L'Île-de-France concentre le plus grand nombre d'installations PAC de France. La densité des installateurs RGE y est maximale, ce qui permet d'obtenir des devis compétitifs rapidement. Les plafonds de revenus ANAH y sont plus élevés qu'en province.",
    conseillLocal:
      "En IDF, les plafonds MaPrimeRénov' sont majorés de 30%. Une personne seule peut être classée 'très modeste' jusqu'à 22 152 €/an (vs 17 009 € en province).",
    villes: [
      { nom: "Paris", slug: "paris", nbInstallateurs: 38, codePostaux: ["75001","75002","75003","75004","75005","75006","75007","75008","75009","75010","75011","75012","75013","75014","75015","75016","75017","75018","75019","75020"], population: 2_161_000, specificiteLocale: "Immeuble haussmannien : PAC air-air souvent privilégiée. PAC air-eau pour maisons des banlieues." },
      { nom: "Versailles", slug: "versailles", nbInstallateurs: 12, codePostaux: ["78000"], population: 85_000 },
      { nom: "Boulogne-Billancourt", slug: "boulogne-billancourt", nbInstallateurs: 14, codePostaux: ["92100"], population: 119_000 },
      { nom: "Saint-Denis", slug: "saint-denis", nbInstallateurs: 8, codePostaux: ["93200"], population: 113_000 },
      { nom: "Nanterre", slug: "nanterre", nbInstallateurs: 9, codePostaux: ["92000"], population: 96_000 },
      { nom: "Créteil", slug: "creteil", nbInstallateurs: 7, codePostaux: ["94000"], population: 92_000 },
    ],
    economieAnnuelleMoyenne: "1 200 – 1 600 €/an",
    nbDossiersMaPrime2025: "42 000",
  },

  "auvergne-rhone-alpes": {
    nom: "Auvergne-Rhône-Alpes",
    slug: "auvergne-rhone-alpes",
    nomCourt: "AuRA",
    nbInstallateurs: 112,
    delaiMoyen: "3 à 5 semaines",
    aidesLocales: {
      nom: "Aide Région AuRA Rénovation",
      montant: "jusqu'à 1 500 €",
    },
    climat: "Continental montagnard — hivers froids (-5 à 5°C), étés tempérés",
    descriptionLocale:
      "Avec ses hivers rigoureux et son parc immobilier souvent antérieur aux années 2000, la région AuRA est l'une des plus dynamiques pour les installations PAC. L'économie sur le chauffage y est parmi les plus élevées de France.",
    conseillLocal:
      "En zone de montagne (Savoie, Haute-Savoie), privilégiez une PAC avec résistance d'appoint électrique pour les pics de froid. Les COP réduits en altitude sont compensés par les fortes économies sur le fioul.",
    villes: [
      { nom: "Lyon", slug: "lyon", nbInstallateurs: 28, codePostaux: ["69001","69002","69003","69004","69005","69006","69007","69008","69009"], population: 516_000 },
      { nom: "Grenoble", slug: "grenoble", nbInstallateurs: 18, codePostaux: ["38000"], population: 158_000, specificiteLocale: "Ville pionnière de la rénovation énergétique. Nombreux installateurs spécialisés." },
      { nom: "Saint-Étienne", slug: "saint-etienne", nbInstallateurs: 14, codePostaux: ["42000"], population: 174_000 },
      { nom: "Clermont-Ferrand", slug: "clermont-ferrand", nbInstallateurs: 11, codePostaux: ["63000"], population: 143_000 },
      { nom: "Annecy", slug: "annecy", nbInstallateurs: 9, codePostaux: ["74000"], population: 134_000 },
      { nom: "Chambéry", slug: "chambery", nbInstallateurs: 8, codePostaux: ["73000"], population: 60_000 },
    ],
    economieAnnuelleMoyenne: "1 400 – 2 000 €/an",
    nbDossiersMaPrime2025: "31 000",
  },

  "provence-alpes-cote-azur": {
    nom: "Provence-Alpes-Côte d'Azur",
    slug: "provence-alpes-cote-azur",
    nomCourt: "PACA",
    nbInstallateurs: 98,
    delaiMoyen: "2 à 3 semaines",
    aidesLocales: {
      nom: "Aide Région PACA Rénovation",
      montant: "jusqu'à 1 200 €",
    },
    climat: "Méditerranéen — étés chauds, hivers doux (5–12°C)",
    descriptionLocale:
      "Le climat méditerranéen de la PACA favorise les PAC réversibles : chauffage en hiver et climatisation en été. Le COP élevé grâce à des températures extérieures douces garantit un retour sur investissement rapide.",
    conseillLocal:
      "En PACA, la PAC air-air réversible est souvent plus pertinente que la PAC air-eau, car le besoin de climatisation est aussi important que le chauffage. Vérifiez la compatibilité de votre système de distribution.",
    villes: [
      { nom: "Marseille", slug: "marseille", nbInstallateurs: 26, codePostaux: ["13001","13002","13003","13004","13005","13006","13007","13008","13009","13010","13011","13012","13013","13014","13015","13016"], population: 870_000 },
      { nom: "Nice", slug: "nice", nbInstallateurs: 21, codePostaux: ["06000","06100","06200","06300"], population: 342_000, specificiteLocale: "Marché très dynamique. PAC air-air préférée en appartements côtiers." },
      { nom: "Toulon", slug: "toulon", nbInstallateurs: 16, codePostaux: ["83000","83100","83200"], population: 177_000 },
      { nom: "Aix-en-Provence", slug: "aix-en-provence", nbInstallateurs: 14, codePostaux: ["13100"], population: 143_000 },
      { nom: "Avignon", slug: "avignon", nbInstallateurs: 10, codePostaux: ["84000"], population: 92_000 },
      { nom: "Cannes", slug: "cannes", nbInstallateurs: 9, codePostaux: ["06400"], population: 74_000 },
    ],
    economieAnnuelleMoyenne: "700 – 1 200 €/an",
    nbDossiersMaPrime2025: "24 000",
  },

  occitanie: {
    nom: "Occitanie",
    slug: "occitanie",
    nomCourt: "Occitanie",
    nbInstallateurs: 89,
    delaiMoyen: "3 à 6 semaines",
    climat: "Méditerranéen à continental — très contrasté selon zones",
    descriptionLocale:
      "L'Occitanie bénéficie d'un ensoleillement exceptionnel qui améliore le COP des PAC. La région connaît une forte croissance des installations, portée par la hausse des prix de l'énergie et les aides 2026.",
    conseillLocal:
      "Dans les zones de montagne (Pyrénées), optez pour une PAC haute température compatible avec les anciens radiateurs. Sur le littoral, une PAC réversible couvre aussi bien le chauffage que la climatisation.",
    villes: [
      { nom: "Toulouse", slug: "toulouse", nbInstallateurs: 24, codePostaux: ["31000","31100","31200","31300","31400","31500"], population: 493_000 },
      { nom: "Montpellier", slug: "montpellier", nbInstallateurs: 19, codePostaux: ["34000","34070","34080","34090"], population: 290_000, specificiteLocale: "Université très active sur la transition énergétique. Marché jeune et innovant." },
      { nom: "Nîmes", slug: "nimes", nbInstallateurs: 11, codePostaux: ["30000"], population: 150_000 },
      { nom: "Perpignan", slug: "perpignan", nbInstallateurs: 9, codePostaux: ["66000","66100"], population: 122_000 },
      { nom: "Narbonne", slug: "narbonne", nbInstallateurs: 7, codePostaux: ["11100"], population: 55_000 },
      { nom: "Béziers", slug: "beziers", nbInstallateurs: 8, codePostaux: ["34500"], population: 78_000 },
    ],
    economieAnnuelleMoyenne: "800 – 1 400 €/an",
    nbDossiersMaPrime2025: "22 000",
  },

  "hauts-de-france": {
    nom: "Hauts-de-France",
    slug: "hauts-de-france",
    nomCourt: "HdF",
    nbInstallateurs: 76,
    delaiMoyen: "3 à 5 semaines",
    aidesLocales: {
      nom: "Pass Rénovation Hauts-de-France",
      montant: "jusqu'à 2 500 €",
    },
    climat: "Océanique froid — hivers longs et froids (0–5°C), étés courts",
    descriptionLocale:
      "Les Hauts-de-France ont l'un des parcs immobiliers les plus anciens de France, avec beaucoup de maisons construites avant 1970 et chauffées au fioul. Le potentiel d'économies est considérable.",
    conseillLocal:
      "Dans les Hauts-de-France, le froid hivernal exige une PAC avec un bon COP à basse température (modèles basse consommation jusqu'à -15°C). Évitez les PAC entrée de gamme peu efficaces en dessous de -5°C.",
    villes: [
      { nom: "Lille", slug: "lille", nbInstallateurs: 21, codePostaux: ["59000","59160","59260","59777","59800"], population: 234_000 },
      { nom: "Amiens", slug: "amiens", nbInstallateurs: 12, codePostaux: ["80000","80080","80090"], population: 133_000 },
      { nom: "Roubaix", slug: "roubaix", nbInstallateurs: 10, codePostaux: ["59100"], population: 97_000, specificiteLocale: "Fort taux de ménages modestes. Potentiel MaPrimeRénov' maximal." },
      { nom: "Tourcoing", slug: "tourcoing", nbInstallateurs: 9, codePostaux: ["59200"], population: 98_000 },
      { nom: "Valenciennes", slug: "valenciennes", nbInstallateurs: 8, codePostaux: ["59300","59400"], population: 45_000 },
      { nom: "Calais", slug: "calais", nbInstallateurs: 7, codePostaux: ["62100"], population: 73_000 },
    ],
    economieAnnuelleMoyenne: "1 500 – 2 200 €/an",
    nbDossiersMaPrime2025: "19 000",
  },

  bretagne: {
    nom: "Bretagne",
    slug: "bretagne",
    nomCourt: "Bretagne",
    nbInstallateurs: 65,
    delaiMoyen: "3 à 5 semaines",
    climat: "Océanique tempéré — hivers doux et humides (5–10°C), étés frais",
    descriptionLocale:
      "En Bretagne, les maisons en pierre et les longères sont particulièrement bien adaptées aux PAC air-eau. Le climat doux garantit un COP élevé toute l'année, avec un excellent rendement même en hiver.",
    conseillLocal:
      "Le granit breton stocke bien la chaleur mais isole peu. Combinez l'installation PAC avec un audit énergétique pour optimiser vos économies. Le plancher chauffant est idéal dans les longères rénovées.",
    villes: [
      { nom: "Rennes", slug: "rennes", nbInstallateurs: 18, codePostaux: ["35000","35200","35700"], population: 220_000 },
      { nom: "Brest", slug: "brest", nbInstallateurs: 14, codePostaux: ["29200"], population: 139_000 },
      { nom: "Quimper", slug: "quimper", nbInstallateurs: 9, codePostaux: ["29000"], population: 64_000 },
      { nom: "Lorient", slug: "lorient", nbInstallateurs: 8, codePostaux: ["56100"], population: 58_000 },
      { nom: "Saint-Malo", slug: "saint-malo", nbInstallateurs: 7, codePostaux: ["35400"], population: 47_000, specificiteLocale: "Marché dynamique avec forte proportion de maisons secondaires rénovées." },
      { nom: "Vannes", slug: "vannes", nbInstallateurs: 9, codePostaux: ["56000"], population: 55_000 },
    ],
    economieAnnuelleMoyenne: "900 – 1 400 €/an",
    nbDossiersMaPrime2025: "14 000",
  },
};

export function getRegionData(slug: string): RegionData | null {
  return REGIONS[slug] ?? null;
}

export function getAllRegionSlugs(): string[] {
  return Object.keys(REGIONS);
}
