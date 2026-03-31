import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité | My Challenge",
  description: "Politique de confidentialité (RGPD) de l'application PISGA.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <Link href="/" className="mb-6 inline-block text-green-400 hover:text-green-300">
          ← Retour a l&apos;accueil
        </Link>
        <h1 className="mb-8 text-4xl font-bold">Politique de confidentialite (RGPD)</h1>

        <section className="space-y-8 text-gray-200">
          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">1. Donnees collectees</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Nom</li>
              <li>Email</li>
              <li>Donnees techniques</li>
              <li>Videos</li>
              <li>Metadonnees</li>
              <li>Donnees de paiement (via prestataires uniquement)</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">2. Finalites</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>gestion du compte</li>
              <li>participation aux defis</li>
              <li>arbitrage</li>
              <li>securite</li>
              <li>anti-fraude</li>
              <li>statistiques</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">3. Base legale</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>execution du contrat</li>
              <li>interet legitime (securite, fraude)</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">4. Hebergement</h2>
            <p>Google Cloud Platform (UE / EMEA)</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">5. Duree de conservation</h2>
            <p>Videos : 30 jours apres la fin du defi.</p>
            <p className="mt-2">
              Possibilite de conservation plus longue en cas de fraude ou litige.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">6. Paiements</h2>
            <p>Les paiements sont traites par :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>PayPal</li>
              <li>Apple Pay</li>
              <li>Google Pay</li>
            </ul>
            <p className="mt-2">Aucune donnee bancaire n&apos;est stockee par PISGA.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">7. Droits des utilisateurs</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>acces</li>
              <li>rectification</li>
              <li>suppression</li>
              <li>portabilite</li>
            </ul>
            <p className="mt-2">Contact : contact@pisgaapp.com</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">8. Utilisation marketing</h2>
            <p>
              Les videos peuvent etre utilisees a des fins marketing uniquement avec
              consentement explicite.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">9. Securite</h2>
            <p>PISGA met en oeuvre des mesures techniques pour proteger les donnees.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">10. Cookies et tracking</h2>
            <p>Des outils d&apos;analyse peuvent etre utilises pour ameliorer le service.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
