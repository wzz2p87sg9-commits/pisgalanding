import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CGU | My Challenge",
  description: "Conditions Générales d'Utilisation de l'application PISGA.",
};

export default function CguPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <Link href="/" className="mb-6 inline-block text-green-400 hover:text-green-300">
          ← Retour a l&apos;accueil
        </Link>
        <h1 className="mb-8 text-4xl font-bold">Conditions générales d&apos;utilisation (CGU)</h1>

        <section className="space-y-8 text-gray-200">
          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">1. Objet</h2>
            <p>
              L&apos;application permet aux utilisateurs de participer a des defis
              sportifs filmes, de soumettre des videos, d&apos;etre classes et de
              recevoir des gains.
            </p>
            <p className="mt-2">
              L&apos;utilisation implique l&apos;acceptation pleine et entiere des presentes CGU.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">2. Acces et compte</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Un seul compte par personne.</li>
              <li>Informations exactes obligatoires.</li>
              <li>Interdiction de partager, vendre ou preter un compte.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">3. Participation aux defis</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Les defis doivent etre realises personnellement.</li>
              <li>
                Toute falsification est interdite : montage, IA, acceleration, substitution de personne.
              </li>
              <li>Le respect strict des regles specifiques a chaque defi est obligatoire.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">4. Videos</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Video obligatoire pour valider une participation.</li>
              <li>Une seule prise, sans montage.</li>
              <li>Corps visible en entier si requis.</li>
            </ul>
            <p className="mt-3">Les videos peuvent etre consultees par :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>les arbitres</li>
              <li>les participants du defi</li>
              <li>l&apos;equipe PISGA</li>
            </ul>
            <p className="mt-3">Aucune diffusion publique sans consentement explicite.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">5. Arbitrage et decisions</h2>
            <p>Les performances sont validees par :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>l&apos;equipe PISGA</li>
              <li>ou des coachs certifies</li>
              <li>et/ou des systemes automatises (IA)</li>
            </ul>
            <p className="mt-3 font-semibold">
              PISGA se reserve le droit de refuser toute performance, sans obligation de justification detaillee.
            </p>
            <p className="mt-2 font-semibold">
              En cas de litige, la decision finale de PISGA est definitive et non contestable.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">6. Anti-fraude</h2>
            <p>Toute tentative de fraude entraine :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>exclusion immediate</li>
              <li>suppression du compte</li>
              <li>annulation des gains</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">7. Pouvoirs de la plateforme</h2>
            <p>PISGA se reserve le droit a tout moment de :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>suspendre ou supprimer un compte</li>
              <li>annuler un defi</li>
              <li>modifier les regles</li>
              <li>refuser un acces</li>
            </ul>
            <p className="mt-2">Sans preavis ni indemnite.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">8. Responsabilite</h2>
            <p>L&apos;utilisateur reconnait que :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>il participe a ses propres risques</li>
              <li>PISGA n&apos;est pas responsable des blessures, accidents ou dommages</li>
            </ul>
            <p className="mt-2 font-semibold">L&apos;utilisateur s&apos;engage a etre apte physiquement.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">9. Propriete intellectuelle</h2>
            <p>Les contenus de l&apos;application sont proteges.</p>
            <p>Les videos restent la propriete de l&apos;utilisateur.</p>
            <p className="mt-2">Mais l&apos;utilisateur accorde une licence a PISGA pour :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>arbitrage</li>
              <li>anti-fraude</li>
              <li>fonctionnement du service</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">10. Modifications</h2>
            <p>Les CGU peuvent etre modifiees a tout moment.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">11. Droit applicable</h2>
            <p>Droit francais.</p>
            <p>Tribunaux competents en France.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
