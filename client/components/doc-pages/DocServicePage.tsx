import { motion, MotionConfig } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Mail } from "lucide-react";
import Seo from "@/components/Seo";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import PageHero from "@/components/premium/PageHero";
import ServiceSection, { type ServiceFeature } from "@/components/premium/ServiceSection";
import ContactLinkText from "@/components/premium/ContactLinkText";
import FloatingShapes from "@/components/landing/FloatingShapes";

export interface DocContent {
  title: string;
  lead: readonly string[];
  intro: readonly string[];
  sections: readonly { heading: string; paragraphs: readonly string[]; bullets: readonly ServiceFeature[] }[];
  closing: readonly string[];
}

export interface DocSectionLook {
  /** Gold eyebrow (UI label, not writer copy). */
  tagline: string;
  /** Used only when the writer gave the section no intro line. */
  subtitle?: string;
  icons: LucideIcon[];
  image: string;
  imageAlt: string;
  variant?: "split" | "band";
  reverse?: boolean;
}

interface Props {
  doc: DocContent;
  path: string;
  heroTagline: string;
  goldSuffix: string;
  heroImage: string;
  sections: DocSectionLook[];
}

/** A page rendered verbatim from one of the writer's docs: hero, alternating sections, optional closing. */
export default function DocServicePage({ doc, path, heroTagline, goldSuffix, heroImage, sections }: Props) {
  const { title, lead, intro, closing } = doc;
  const description = intro[0] ?? lead[0] ?? title;
  const firstId = `${path.split("/").pop()}-1`;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative overflow-hidden bg-background text-foreground">
        <Seo title={title.split(" | ")[0]} description={description} path={path} />

        <PageHero
          tagline={heroTagline}
          title={title}
          goldSuffix={goldSuffix}
          subtitle={
            <>
              {lead.map((p) => (
                <span key={p} className="block font-heading text-xl md:text-2xl text-neutral-900 dark:text-white">
                  {p}
                </span>
              ))}
              {intro.map((p, i) => (
                <span key={p} className={`block ${i || lead.length ? "mt-3" : ""}`}>
                  {p}
                </span>
              ))}
            </>
          }
          breadcrumb={title.split(" | ")[0]}
          image={heroImage}
          nextId={firstId}
        />

        <div className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(55%_30%_at_10%_10%,rgba(230,167,0,0.06),transparent_70%),radial-gradient(55%_30%_at_90%_60%,rgba(230,167,0,0.05),transparent_70%)]" />

          {doc.sections.map((s, i) => {
            const look = sections[i];
            return (
              <ServiceSection
                key={s.heading}
                id={`${path.split("/").pop()}-${i + 1}`}
                index={i + 1}
                tagline={look.tagline}
                heading={s.heading}
                paragraph={s.paragraphs[0] ?? look.subtitle ?? ""}
                moreParagraphs={s.paragraphs.slice(1)}
                features={s.bullets}
                icons={look.icons}
                image={look.image}
                imageAlt={look.imageAlt}
                variant={look.variant}
                reverse={look.reverse}
              />
            );
          })}

          {closing.length > 0 && (
            <section className="relative isolate overflow-hidden pt-4 pb-16 md:pb-20">
              <FloatingShapes />
              <div className="container">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-px"
                >
                  <motion.div
                    aria-hidden
                    className="absolute -inset-[150%] bg-[conic-gradient(from_0deg,transparent_0deg,#E6A700_60deg,transparent_120deg,transparent_240deg,#F4C430_300deg,transparent_360deg)]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="relative rounded-[calc(1.5rem-1px)] bg-white p-8 text-center dark:bg-[#0b0b0b] sm:p-12">
                    <div aria-hidden className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(230,167,0,0.14),transparent_70%)]" />
                    <span className="relative mx-auto flex size-14 items-center justify-center rounded-2xl bg-corporate-gold/15 ring-1 ring-corporate-gold/40">
                      <Mail aria-hidden className="size-6 text-corporate-gold" strokeWidth={1.6} />
                    </span>
                    <h2 className="relative mt-5 font-heading text-2xl md:text-3xl text-neutral-900 dark:text-white">{closing[0]}</h2>
                    {closing.slice(1).map((p) => (
                      <p key={p} className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                        <ContactLinkText text={p} />
                      </p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
          )}
        </div>

        <ScrollToTop />
      </main>
    </MotionConfig>
  );
}
