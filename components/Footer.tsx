import Link from "next/link";

const REGIONS = [
  { slug: "ile-de-france",    label: "Île-de-France" },
  { slug: "auvergne-rhone-alpes", label: "Auvergne-Rhône-Alpes" },
  { slug: "provence-alpes-cote-azur", label: "PACA" },
  { slug: "occitanie",        label: "Occitanie" },
  { slug: "hauts-de-france",  label: "Hauts-de-France" },
  { slug: "bretagne",         label: "Bretagne" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-eco-500 flex items-center justify-center">
                <span className="text-white text-sm">🌿</span>
              </div>
              <span className="font-black text-white text-lg">PAC France</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Le guide de référence pour installer une pompe à chaleur en France.
              Comparez, simulez, économisez.
            </p>
            <div className="flex gap-3 pt-1">
              {["facebook", "twitter", "youtube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-brand-600 flex items-center justify-center transition-colors"
                >
                  <span className="text-xs capitalize">{s[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Guides */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-sm uppercase tracking-wide">Guides PAC</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/guide-pompe-a-chaleur", label: "Guide complet 2026" },
                { href: "/comparatif-pac-air-eau-air-air", label: "PAC Air-Eau vs Air-Air" },
                { href: "/#simulateur", label: "Simulateur aides" },
                { href: "/contact", label: "Devis gratuit" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-brand-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Régions */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-sm uppercase tracking-wide">Installateurs par région</h3>
            <ul className="space-y-2 text-sm">
              {REGIONS.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/installateur/${r.slug}`}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal + Aides */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-sm uppercase tracking-wide">Informations</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "#", label: "Mentions légales" },
                { href: "#", label: "Politique de confidentialité" },
                { href: "#", label: "À propos" },
                { href: "#", label: "Contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-brand-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-2 space-y-1.5 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="text-eco-400">✓</span>
                <span>Site d'information et de mise en relation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-eco-400">✓</span>
                <span>Partenaires installateurs certifiés RGE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PAC France. Tous droits réservés.</p>
          <p className="text-center md:text-right">
            Site affilié – Les aides présentées sont des estimations indicatives.
            <br className="hidden md:inline" />
            Consultez l'<a href="https://www.anah.gouv.fr" className="text-slate-400 hover:text-brand-400 underline transition-colors" rel="noopener noreferrer" target="_blank">ANAH</a> pour les montants officiels.
          </p>
        </div>
      </div>
    </footer>
  );
}
