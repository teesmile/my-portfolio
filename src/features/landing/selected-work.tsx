import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { portfolioConfig } from "@/config/site";
import { published } from "@/config/writing";
import RenalLoop from "./renal-loop";
import { textLinkClass } from "@/components/ui/text-link";
import { stagger } from "@/components/layout/stagger";

/* Four previews, four kinds of thing: the lead project as it looks on a
   laptop, the benchmark's key idea as a loop, the app as it looks on a
   phone, the latest piece as it looks when shared. They share a frame and
   a rule, not a template, so the row reads as pieces of work rather than
   tiles. The order is the Work page's: the ballot first, the evaluation
   work second.

   Every frame is a fixed 16:10 box and every image fills it, so nothing can
   shift when an image arrives. Images are lazy: the section is below the
   fold by construction. */

type Card = {
  href: Route;
  meta: string;
  title: string;
  line: string;
  preview: React.ReactNode;
};

export default function SelectedWork() {
  const { evaluation, projects } = portfolioConfig;
  const ballot = projects.find((project) => project.slug === "whos-on-my-ballot")!;
  const juryside = projects.find((project) => project.slug === "juryside")!;
  /* Newest first; on a tie the config order stands (Array sort is stable). */
  const newest = [...published].sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
  const latest = newest[0];

  const cards: Card[] = [
    {
      href: `/work/${ballot.slug}` as Route,
      /* The same line as on the Work page: the status ("Live") stands in
         for the year (site.ts). */
      meta: `${ballot.status ?? ballot.year} · ${ballot.role}`,
      title: ballot.title,
      line: "Nigeria's 2027 elections are more than the presidential race: say where you vote, see every candidate in every race on your ballot.",
      preview: (
        <Image
          src={ballot.preview!}
          alt={`${ballot.title} on a laptop`}
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 100vw"
          loading="lazy"
          className="object-cover object-top"
        />
      ),
    },
    {
      href: "/work/renal-dosing-task",
      meta: `AI evaluation · ${evaluation.period}`,
      title: evaluation.sample.title,
      line: evaluation.sample.teaser,
      preview: <RenalLoop />,
    },
    {
      href: `/work/${juryside.slug}` as Route,
      meta: `${juryside.status ?? juryside.year} · ${juryside.role}`,
      title: juryside.title,
      line: "Pick between two real things before you see the name, then say whether you would still take it.",
      /* On a phone, where most people open it. A column in the frame, cropped
         from the top, as the todo app stood here before. */
      preview: (
        <div className="absolute inset-y-0 left-1/2 w-[46%] -translate-x-1/2 border-x border-line">
          <Image
            src="/work/juryside-phone.webp"
            alt={`${juryside.title} on a phone: a blue cloth with the words "Would you still pick it without the name?"`}
            fill
            sizes="(min-width: 1024px) 10vw, (min-width: 768px) 21vw, 46vw"
            loading="lazy"
            className="object-cover object-top"
          />
        </div>
      ),
    },
    {
      href: "/writing",
      meta: `Writing · ${published.length} pieces`,
      title: portfolioConfig.copy.writingHeading.replace(/\.$/, ""),
      line: "Short write-ups on choices made while building this site and the things on it.",
      preview: (
        <Image
          src={`/writing/${latest.slug}/opengraph-image`}
          alt={`Share card for “${latest.title}”`}
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 100vw"
          loading="lazy"
          /* Whole, never cropped: the card is typeset at 1200x630 with
             text near its edges, and cover cut the first letters off. */
          className="object-contain"
        />
      ),
    },
  ];

  return (
    <section
      aria-labelledby="selected-work"
      /* Laid out with the page. It used to be content-visibility: auto with
         a guessed placeholder height, and the page changed height by the
         difference when the browser got round to rendering it, which moved
         the scrollbar and the content under the reader. Four cards with
         lazy images cost next to nothing to lay out. */
      className="px-4 sm:px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-(--container-view)">
        <h2 data-reveal="" id="selected-work" className="text-xl text-accent">
          Selected work
        </h2>
        <ul className="mt-10 grid gap-12 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-6">
          {cards.map((card, index) => (
            <li key={card.href} data-reveal="" style={stagger(index)}>
              <Link href={card.href} className="group block">
                <div className="relative aspect-[16/10] w-full overflow-clip border border-line bg-raised">
                  {card.preview}
                </div>
                <p className="mt-5 text-2xs text-muted">{card.meta}</p>
                <h3 className="mt-2 text-lg text-ink transition-colors group-hover:text-accent">
                  {card.title}
                </h3>
                <p className="mt-2 max-w-[40ch] text-sm text-muted">{card.line}</p>
              </Link>
            </li>
          ))}
        </ul>
        {/* The two newest pieces by name. The Writing card is one link, and a
            link cannot hold others, so they sit under the cards instead: a
            short list, one piece per line with its topic after it, so each
            link is plainly its own. The label sits above the list on a
            phone and to its left from sm up. */}
        <div data-reveal="" className="mt-12 flex flex-col gap-3 text-sm sm:flex-row sm:gap-10">
          <p className="shrink-0 text-muted">Latest writing</p>
          <ul className="flex flex-col gap-2">
            {newest.slice(0, 2).map((entry) => (
              <li key={entry.slug}>
                <Link href={`/writing/${entry.slug}` as Route} className={textLinkClass}>
                  {entry.title}
                </Link>
                <span className="text-muted"> · {entry.topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
