import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions financières | My Challenge",
  description: "Conditions financières concernant les gains et retraits sur PISGA.",
};

export default function ConditionsFinancieresPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <Link href="/" className="mb-6 inline-block text-green-400 hover:text-green-300">
          ← Retour a l&apos;accueil
        </Link>
        <h1 className="mb-8 text-4xl font-bold">Conditions financieres (gains et retraits)</h1>

        <section className="space-y-8 text-gray-200">
          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">1. Participation</h2>
            <p>Certains defis sont gratuits, d&apos;autres payants.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">2. Gains</h2>
            <p>Les gains peuvent etre :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>virements bancaires</li>
              <li>cartes cadeaux</li>
              <li>produits</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">3. Conditions d&apos;obtention</h2>
            <p>Pour recevoir un gain :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>performance validee</li>
              <li>respect des regles</li>
              <li>absence de fraude</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">4. Garantie de gain</h2>
            <p className="font-semibold">
              Les gains sont garantis uniquement si le nombre minimum de participants est atteint.
            </p>
            <p className="mt-2">Sinon : remboursement des participants.</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">5. Paiement</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Paiement apres validation finale.</li>
              <li>Delai variable selon traitement.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">6. Verification</h2>
            <p>PISGA peut exiger :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>verification d&apos;identite</li>
              <li>documents complementaires</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">7. Refus de paiement</h2>
            <p className="font-semibold">
              PISGA se reserve le droit de suspendre ou refuser un paiement en cas de doute sur :
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>la validite de la performance</li>
              <li>le respect des regles</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">8. Remboursements</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Aucun remboursement en cas d&apos;echec.</li>
              <li>En cas de bug : traitement au cas par cas.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">9. Fiscalite</h2>
            <p>L&apos;utilisateur est entierement responsable de ses obligations fiscales.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
