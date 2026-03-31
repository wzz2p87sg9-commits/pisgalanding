import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales | My Challenge",
  description: "Mentions légales de l'application PISGA.",
};

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <Link href="/" className="mb-6 inline-block text-green-400 hover:text-green-300">
          ← Retour a l&apos;accueil
        </Link>
        <h1 className="mb-8 text-4xl font-bold">Mentions légales</h1>

        <section className="space-y-8 text-gray-200">
          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">
              Éditeur du site et de l&apos;application
            </h2>
            <p>SASU PISGA</p>
            <p>Société par actions simplifiée unipersonnelle</p>
            <p>Adresse : 3 avenue du maréchal juin, bâtiment 7, 95500 Gonesse, France</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">Représentant légal</h2>
            <p>Samuel Adjadj</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">Contact</h2>
            <p>Email : contact@pisgaapp.com</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">
              Directeur de la publication
            </h2>
            <p>Samuel Adjadj</p>
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-semibold text-white">Hébergement</h2>
            <p>Google Cloud Platform (GCP) - Union Europeenne</p>
          </div>
        </section>
      </div>
    </main>
  );
}
