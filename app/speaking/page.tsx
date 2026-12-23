import type { Metadata } from "next"

import { pageMetadata } from "@/lib/site"

import { Badge } from "@/components/ui/Badge"
import { ButtonLink } from "@/components/ui/ButtonLink"
import { PageHeader } from "@/components/ui/PageHeader"
import { Section } from "@/components/ui/Section"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { getPastTalks, getUpcomingTalks, type Talk } from "@/lib/data"
import { formatDateRange } from "@/lib/formatDate"

// Re-render daily so a talk moves from Upcoming to Past on its own,
// without waiting for the next deploy.
export const revalidate = 86400

export const metadata: Metadata = pageMetadata({
  title: "Speaking",
  description:
    "Conference talks, panels, and workshops by Waskar Paulino on AI, creative coding, and startup leadership.",
  path: "/speaking",
})

function TalkItem({ talk }: { talk: Talk }) {
  return (
    <article className="rounded-2xl border border-th-line bg-th-surface-card p-6 shadow-lg shadow-th-shadow transition-all duration-300 hover:-translate-y-1 hover:border-th-line-hover hover:shadow-xl sm:p-8">
      <h3 className="text-lg font-semibold text-th-heading sm:text-xl">
        {talk.url ? (
          <a
            href={talk.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-th-accent-text"
          >
            {talk.title}
          </a>
        ) : (
          talk.title
        )}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-th-body sm:text-base">
        {talk.description}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-th-muted">
        {talk.format && <Badge>{talk.format}</Badge>}
        <span>{formatDateRange(talk.date, talk.endDate)}</span>
        <span>{talk.venue}</span>
      </div>
    </article>
  )
}

export default function SpeakingPage() {
  const upcomingTalks = getUpcomingTalks()
  const pastTalks = getPastTalks()

  return (
    <section className="mx-auto max-w-3xl py-16">
      <PageHeader
        title="Speaking"
        description="I speak about AI, creative coding, startup leadership, and building in public. Available for conference talks, panels, workshops, and podcast guest appearances."
      />

      {upcomingTalks.length > 0 && (
        <Section>
          <SectionHeading>Upcoming</SectionHeading>
          <div className="mt-6 space-y-6">
            {upcomingTalks.map((talk) => (
              <TalkItem key={`${talk.title}-${talk.date}`} talk={talk} />
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHeading>Past Talks</SectionHeading>
        {pastTalks.length === 0 ? (
          <p className="mt-4 text-th-muted">
            Talk list coming soon. Check back shortly.
          </p>
        ) : (
          <div className="mt-6 space-y-6">
            {pastTalks.map((talk) => (
              <TalkItem key={`${talk.title}-${talk.date}`} talk={talk} />
            ))}
          </div>
        )}
      </Section>

      <Section>
        <SectionHeading>Book Me</SectionHeading>
        <p className="mt-4 text-lg leading-relaxed text-th-body">
          Interested in having me speak at your event? I&apos;d love to hear
          from you.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact">Get in touch</ButtonLink>
        </div>
      </Section>
    </section>
  )
}
