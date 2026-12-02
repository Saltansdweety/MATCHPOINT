import { ArrowRight, MapPin, ShieldCheck, Users } from 'lucide-react';
import { IMAGES } from '../data/matchesData';
import type { ScreenId } from '../types/matchpoint';
import { CourtImage } from './CourtImage';

interface AboutViewProps {
  onNavigate: (screen: ScreenId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="flex flex-col gap-10">
      {/* Who Are We Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 md:p-8">
        <div className="lg:col-span-6 flex flex-col justify-center gap-4">
          <span className="font-label text-[12px] font-semibold uppercase tracking-wider text-light-primary">
            Who Are We
          </span>
          <h1 className="font-headline text-[34px] leading-[38px] md:text-[46px] md:leading-[50px] font-bold uppercase tracking-tight text-light-on-surface text-balance">
            Built So One Missing Player Never Cancels Court Night
          </h1>
          <p className="font-body text-[15px] md:text-[16px] leading-[24px] text-light-on-surface-variant text-pretty">
            MatchPoint connects padel, tennis, basketball, and conditioning athletes across Tbilisi, Kutaisi, and Batumi. When a regular teammate drops out hours before tip-off or first serve, you should not have to forfeit a booked court.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('partner-finder')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-primary hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>Build a Match Request</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('nearby-courts')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <span>Browse Live Courts</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[260px] rounded overflow-hidden border border-light-outline-variant">
          <CourtImage
            src={IMAGES.heroPadelDoubles}
            alt="Athletes playing padel doubles at golden hour"
            fallbackLabel="MatchPoint Community"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* How Does Everything Work */}
      <section id="how-it-works" className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[32px] leading-[36px] font-bold uppercase text-light-on-surface">
            How Does Everything Work?
          </h2>
          <p className="font-body text-[15px] text-light-on-surface-variant">
            Three straightforward steps from an empty slot to four players on court.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-3">
            <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
              01. SELECT FORMAT &amp; TIER
            </span>
            <h3 className="font-title text-[18px] font-semibold text-light-on-surface">
              Pick Your Sport, City &amp; Skill Level
            </h3>
            <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
              Use the Partner Finder to filter by Padel, Tennis, Basketball 2v2, Swimming, or Conditioning, matched strictly to Beginner, Intermediate, or Professional pace.
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-3">
            <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
              02. CLAIM OR POST A SLOT
            </span>
            <h3 className="font-title text-[18px] font-semibold text-light-on-surface">
              Lock the Missing 4th Seat
            </h3>
            <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
              Browse live openings by distance from Chavchavadze Ave or your district, inspect the current 2v2 roster, and confirm your spot in one click.
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-3">
            <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
              03. SPLIT RENT &amp; PLAY
            </span>
            <h3 className="font-title text-[18px] font-semibold text-light-on-surface">
              Coordinate via Squad Notes
            </h3>
            <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
              Check court hours, ball availability, and transparent GEL rent estimates upfront—then meet at the court desk ready to play.
            </p>
          </article>
        </div>
      </section>

      {/* Regional Coverage */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-title text-[16px] font-semibold text-light-on-surface">
              Tbilisi · Kutaisi · Batumi
            </h3>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-1">
              Active courts from Vake and Saburtalo to Kutaisi Central Park and Batumi Boulevard.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Users className="w-5 h-5 text-light-tertiary shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-title text-[16px] font-semibold text-light-on-surface">
              238+ Active Local Athletes
            </h3>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-1">
              Skill-tiered matchmaking prevents lopsided games and keeps rallies competitive.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-title text-[16px] font-semibold text-light-on-surface">
              Zero Platform Markup
            </h3>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-1">
              Split standard club court fees directly at the venue with no hidden booking fees.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
