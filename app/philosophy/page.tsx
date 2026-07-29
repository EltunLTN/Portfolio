import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { PHILOSOPHY_THEMES } from "@/data/philosophy";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Philosophy",
  description:
    "Notes on uncertainty, order, responsibility, human choice and purpose in technology.",
};

export default function PhilosophyPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Philosophy"
        title="Technology explains how. Purpose asks why."
        description="Behind every model, interface and system is a set of choices. These are the ideas I use to question what a product should do, how it should behave and where human judgement belongs."
      />
      <section className="section section--first">
        <PageContainer>
          <div className="philosophy-list">
            {PHILOSOPHY_THEMES.map((theme) => (
              <article key={theme.id} id={theme.id}>
                <span>{theme.index}</span>
                <div>
                  <p className="eyebrow">{theme.title}</p>
                  <h2>{theme.statement}</h2>
                  <p>{theme.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="philosophy-closing">
            <p className="editorial-copy">
              Build the capability. Explain the consequence. Leave the choice
              visible.
            </p>
            <Button href="/contact">Start a conversation</Button>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}
