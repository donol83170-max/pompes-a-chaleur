const ITEMS = [
  { icon: "🏛️", text: "MaPrimeRénov' officiel", sub: "Partenaire ANAH" },
  { icon: "🔒", text: "Installateurs certifiés", sub: "Garantie RGE Qualibat" },
  { icon: "⭐", text: "4,8/5 de satisfaction", sub: "Sur 1 200+ avis" },
  { icon: "🚀", text: "Réponse en 48h", sub: "3 devis comparatifs" },
];

export default function TrustBar() {
  return (
    <div className="bg-slate-50 border-y border-slate-200 py-6">
      <div className="container-main">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ITEMS.map((item) => (
            <div key={item.text} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-xl flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm leading-tight">{item.text}</p>
                <p className="text-xs text-slate-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
