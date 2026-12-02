import {
  ArrowRight,
  Bolt,
  CircleDot,
  Dumbbell,
  MapPin,
  Trophy,
  UserPlus,
  Waves,
} from 'lucide-react';
import {
  CITY_ACTIVE_PLAYERS,
  COURTS_BY_CITY,
  IMAGES,
} from '../data/matchesData';
import type {
  BuilderSport,
  City,
  MatchBuilderState,
  MatchOpening,
  SkillLevel,
} from '../types/matchpoint';
import { CourtImage } from './CourtImage';

interface PartnerFinderViewProps {
  builder: MatchBuilderState;
  featuredMatch: MatchOpening;
  isAuthenticated: boolean;
  onUpdateBuilder: (patch: Partial<MatchBuilderState>) => void;
  onFindPartnerCta: () => void;
  onSubmitMatchBuilder: () => void;
  onOpenMatchLobby: (matchId: string) => void;
}

const SPORTS: { label: BuilderSport; hasIcon?: boolean }[] = [
  { label: 'Padel', hasIcon: true },
  { label: 'Tennis', hasIcon: true },
  { label: 'Pickleball' },
  { label: 'Table Tennis' },
  { label: 'Basketball 2v2' },
  { label: 'Gym & Conditioning' },
  { label: 'Swimming' },
];

const CITIES: City[] = ['Tbilisi', 'Kutaisi', 'Batumi'];
const SKILLS: SkillLevel[] = ['Beginner', 'Intermediate', 'Professional'];

function SportChipIcon({ sport, selected }: { sport: BuilderSport; selected: boolean }) {
  const colorClass = selected ? 'text-light-on-primary' : 'text-light-primary';
  switch (sport) {
    case 'Padel':
      return <Trophy className={`w-4 h-4 ${colorClass}`} aria-hidden="true" />;
    case 'Tennis':
      return <CircleDot className={`w-4 h-4 ${colorClass}`} aria-hidden="true" />;
    case 'Gym & Conditioning':
      return <Dumbbell className={`w-4 h-4 ${colorClass}`} aria-hidden="true" />;
    case 'Swimming':
      return <Waves className={`w-4 h-4 ${colorClass}`} aria-hidden="true" />;
    default:
      return null;
  }
}

export function PartnerFinderView({
  builder,
  featuredMatch,
  isAuthenticated,
  onUpdateBuilder,
  onFindPartnerCta,
  onSubmitMatchBuilder,
  onOpenMatchLobby,
}: PartnerFinderViewProps) {
  const courts = COURTS_BY_CITY[builder.city];
  const activeCount = CITY_ACTIVE_PLAYERS[builder.city];
  const spotsFilled = featuredMatch.players.length;

  const handleCityChange = (city: City) => {
    const nextCourts = COURTS_BY_CITY[city];
    onUpdateBuilder({
      city,
      court: nextCourts[0],
    });
  };

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      {/* HERO SECTION (Web___Partner_Finder + App___Quick_Match) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Column: Proposition & CTA */}
        <div className="lg:col-span-6 flex flex-col justify-center items-start gap-4 md:gap-5 bg-light-surface-container-lowest lg:bg-transparent border lg:border-0 border-light-outline-variant rounded p-5 lg:p-0">
          <div className="inline-flex items-center gap-2 text-light-primary">
            <Bolt className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] font-semibold uppercase tracking-wider">
              Skill-Matched 2v2 &amp; Rally Partners
            </span>
          </div>

          <div className="flex items-center gap-3.5 lg:block w-full">
            <div className="lg:hidden shrink-0">
              <CourtImage
                src={IMAGES.heroPadelDoubles}
                alt="2v2 padel partners"
                className="w-16 h-16 rounded-sm object-cover border border-light-outline-variant"
              />
            </div>
            <h1 className="font-headline text-[32px] leading-[36px] md:text-[52px] md:leading-[56px] font-bold uppercase tracking-tight text-light-on-surface text-balance">
              Never Cancel a 2v2 Match for One Missing Player
            </h1>
          </div>

          <p className="font-body text-[14px] leading-[22px] md:text-[16px] md:leading-[24px] text-light-on-surface-variant max-w-prose text-pretty">
            Short on a fourth for padel or tennis? Pick your sport, city, court, and skill level to match with verified local athletes ready to play today.
          </p>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1">
            <button
              type="button"
              onClick={onFindPartnerCta}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-primary hover:bg-light-primary-container hover:border-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <UserPlus className="w-5 h-5" aria-hidden="true" />
              <span>{isAuthenticated ? 'Browse Nearby Courts' : 'Find Me a Partner'}</span>
            </button>
            <button
              type="button"
              onClick={onSubmitMatchBuilder}
              className="w-full sm:w-auto lg:hidden inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Find Out</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="hidden sm:inline font-label text-[12px] font-semibold text-light-on-surface-variant">
              {isAuthenticated
                ? 'Signed in • Jumps to live matches'
                : 'Takes 30 seconds • Goes to quick sign-up'}
            </span>
          </div>
        </div>

        {/* Right Column: Live Featured Court Card */}
        <div className="lg:col-span-6 flex">
          <button
            type="button"
            onClick={() => onOpenMatchLobby(featuredMatch.id)}
            className="w-full text-left group relative rounded overflow-hidden border-2 border-light-on-surface bg-light-surface-container-lowest flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="relative w-full h-56 sm:h-72 lg:flex-1 lg:min-h-[300px] overflow-hidden bg-light-surface-container-low">
              <CourtImage
                src={IMAGES.heroPadelDoubles}
                alt="Four players competing in a sunlit 2v2 padel doubles match"
                fallbackLabel="Vake Padel Court #1"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="p-4 bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-mono text-[13px] font-semibold tabular-nums shrink-0">
                  {spotsFilled}/{featuredMatch.totalSpots}
                </span>
                <div className="min-w-0">
                  <p className="font-title text-[15px] md:text-[16px] font-semibold text-light-on-surface truncate">
                    {featuredMatch.courtName} #1 · {featuredMatch.dateLabel} {featuredMatch.timeSlot}
                  </p>
                  <p className="font-body text-[13px] md:text-[14px] text-light-on-surface-variant truncate">
                    {featuredMatch.summary}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end shrink-0 gap-0.5">
                <span className="font-mono text-[13px] font-medium text-light-tertiary tabular-nums">
                  {featuredMatch.distanceKm.toFixed(1)} KM
                </span>
                <span className="font-label text-[11px] font-semibold uppercase text-light-primary group-hover:underline">
                  Open Lobby →
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* INTERACTIVE MATCH BUILDER */}
      <section
        id="match-builder"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-8 flex flex-col gap-7 md:gap-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-light-outline-variant pb-5">
          <div>
            <h2 className="font-headline text-[28px] leading-[32px] md:text-[36px] md:leading-[40px] font-bold uppercase text-light-on-surface">
              Build Your Match Request
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
              Select your sport, city, preferred court, and skill tier so we only surface fair, balanced games.
            </p>
          </div>
          <span className="font-mono text-[13px] font-medium text-light-primary tabular-nums whitespace-nowrap shrink-0">
            {activeCount} ACTIVE PLAYERS IN {builder.city.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8">
          {/* 1. Choose your sport */}
          <div className="flex flex-col gap-3">
            <span className="font-label text-[14px] font-semibold text-light-on-surface">
              1. Choose your sport from the list
            </span>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Choose your sport">
              {SPORTS.map(({ label }) => {
                const selected = builder.sport === label;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateBuilder({ sport: label })}
                    className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-sm font-label text-[14px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-light-primary text-light-on-primary border-2 border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <SportChipIcon sport={label} selected={selected} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Choose your city */}
          <div className="flex flex-col gap-3">
            <span className="font-label text-[14px] font-semibold text-light-on-surface">
              2. Choose your city
            </span>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Choose your city">
              {CITIES.map((city) => {
                const selected = builder.city === city;
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleCityChange(city)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] rounded-sm font-label text-[14px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-light-primary text-light-on-primary border-2 border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{city}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Choose your court */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="court-select"
              className="font-label text-[14px] font-semibold text-light-on-surface"
            >
              3. Choose your court
            </label>
            <select
              id="court-select"
              value={builder.court}
              onChange={(e) => onUpdateBuilder({ court: e.target.value })}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              {courts.map((courtName) => (
                <option key={courtName} value={courtName}>
                  {courtName}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Choose your skill level */}
          <div className="flex flex-col gap-3">
            <span className="font-label text-[14px] font-semibold text-light-on-surface">
              4. Choose your skill level
            </span>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Choose your skill level">
              {SKILLS.map((skill) => {
                const selected = builder.skill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateBuilder({ skill })}
                    className={`inline-flex items-center justify-center px-4 py-2 min-h-[42px] rounded-sm font-label text-[14px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-light-primary text-light-on-primary border-2 border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5. What are you looking for? + Match Now CTA */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitMatchBuilder();
          }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end pt-4 border-t border-light-outline-variant"
        >
          <div className="md:col-span-9">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-light-on-surface">
                5. What are you looking for?
              </span>
              <input
                type="text"
                value={builder.note}
                onChange={(e) => onUpdateBuilder({ note: e.target.value })}
                placeholder="Describe your match format (1v1, 2v2), time window, or partner preference"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-[14px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>
          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-primary hover:bg-light-primary-container hover:border-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Match Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
