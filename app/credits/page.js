import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "Credits",
  description: "Who designed and built The Neighbourhood Cocktails website.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <>
      <SiteHeader />
      <main className="privacy-page">
        <header className="privacy-hero">
          <p className="eyebrow">About this website</p>
          <h1>Credits</h1>
        </header>

        <div className="privacy-layout credits-layout">
          <article className="privacy-content">
            <section>
              <p>
                The Neighbourhood Cocktails website was designed and built in
                2026 by{" "}
                <a
                  href="https://malaikastudios.co.ke"
                  target="_blank"
                  rel="noopener"
                >
                  Malaika Studios
                </a>
                .
              </p>
              <p>
                Malaika Studios handled the design, development and search
                optimisation, from the booking flow and cocktail menu to the
                content system the team uses to keep the site up to date.
              </p>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
