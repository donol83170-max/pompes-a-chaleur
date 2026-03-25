import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Devis Gratuit Pompe à Chaleur – 3 Installateurs RGE en 48h",
  description:
    "Recevez 3 devis d'installateurs RGE certifiés pour votre pompe à chaleur. Gratuit, sans engagement, réponse sous 48h.",
  path: "/contact",
  keywords: ["devis pompe à chaleur gratuit", "installateur RGE devis"],
});

export default function ContactPage() {
  // ⚠️  ZONE D'INTÉGRATION AFFILIÉ
  // Remplacez le contenu de cette page par votre formulaire d'affilié
  // ou ajoutez un redirect vers votre lien partenaire.
  // Exemple : redirect("https://votre-lien-affilie.com?utm_source=pac-france")

  return (
    <div className="section bg-gradient-to-b from-slate-50 to-white min-h-screen">
      <div className="container-main max-w-2xl text-center space-y-6">
        <div className="text-6xl">📋</div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900">
          Recevoir mon devis gratuit
        </h1>
        <p className="text-slate-600 text-lg">
          Vous allez être mis en relation avec nos installateurs RGE partenaires
          pour recevoir 3 devis comparatifs.
        </p>

        {/* PLACEHOLDER – Intégrez votre iframe/formulaire affilié ici */}
        <div className="card bg-brand-50 border-brand-200 p-8 space-y-4">
          <div className="badge bg-eco-100 text-eco-700 mx-auto">
            ✅ Gratuit · Sans engagement · 48h
          </div>
          <p className="text-sm text-slate-600">
            <strong>Zone de formulaire affilié</strong><br />
            Intégrez ici votre formulaire partenaire ou un iframe d'affiliation.
          </p>

          {/* Bouton vers lien affilié (à remplacer) */}
          <a
            href="#votre-lien-affilie"
            className="btn-eco w-full text-base py-4"
          >
            🚀 Accéder au formulaire de devis
          </a>

          <p className="text-xs text-slate-400">
            En cliquant, vous acceptez d'être contacté par nos partenaires installateurs.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          {[
            { icon: "🏆", title: "Installateurs RGE", desc: "Certifiés Qualibat" },
            { icon: "💰", title: "Aides incluses", desc: "MaPrimeRénov' + CEE" },
            { icon: "⚡", title: "Réponse rapide", desc: "Sous 48 heures" },
          ].map((item) => (
            <div key={item.title} className="card space-y-1">
              <div className="text-2xl">{item.icon}</div>
              <p className="font-bold text-slate-800 text-sm">{item.title}</p>
              <p className="text-xs text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
