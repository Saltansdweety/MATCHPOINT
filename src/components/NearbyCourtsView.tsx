import {
  Bolt,
  CircleDot,
  Dumbbell,
  MapPin,
  Menu,
  PlusCircle,
  Route,
  Trophy,
  User,
  Waves,
} from 'lucide-react';
import type {
  BuilderSport,
  City,
  MatchOpening,
  SkillLevel,
  SportCategory,
} from '../types/matchpoint';
import { CourtImage } from './CourtImage';

interface NearbyCourtsViewProps {
  matches: MatchOpening[];
  selectedCategory: SportCategory;
  selectedCity: City;
  selectedSkill: SkillLevel | 'All';
  searchQuery: string;
  maxDistanceKm: number;
  currentUserMatchIds: string[];
  bannerNotice: string | null;
  onSelectCategory: (cat: SportCategory) => void;
  onSelectCity: (city: City) => void;
  onSelectSkill: (skill: SkillLevel | 'All') => void;
  onSearchChange: (q: string) => void;
  onDistanceChange: (km: number) => void;
  onResetFilters: () => void;
  onOpenPostOpening: () => void;
  onOpenMatchLobby: (matchId: string) => void;
  onDismissNotice: () => void;
}

const SIDEBAR_CATEGORIES: { id: SportCategory; label: string }[] = [
  { id: 'All', label: 'All Courts & 2v2' },
  { id: 'Padel', label: 'Padel' },
  { id: 'Tennis', label: 'Tennis' },
  { id: 'Gym & Conditioning', label: 'Gym & Conditioning' },
  { id: 'Swimming', label: 'Swimming' },
  { id: 'Basketball 2v2', label: 'Basketball 2v2' },
  { id: 'Pickleball', label: 'Pickleball' },
  { id: 'Table Tennis', label: 'Table Tennis' },
];

const DISTANCE_RINGS = [0.5, 1, 5, 10, 100];
const CITIES: City[] = ['Tbilisi', 'Kutaisi', 'Batumi'];
const SKILLS: (SkillLevel | 'All')[] = ['All', 'Beginner', 'Intermediate', 'Professional'];

function SportBadgeIcon({ sport }: { sport: BuilderSport }) {
  switch (sport) {
    case 'Padel':
    case 'Pickleball':
    case 'Table Tennis':
      return <Trophy className="w-4 h-4" aria-hidden="true" />;
    case 'Tennis':
      return <CircleDot className="w-4 h-4" aria-hidden="true" />;
    case 'Gym & Conditioning':
      return <Dumbbell className="w-4 h-4" aria-hidden="true" />;
    case 'Swimming':
      return <Waves className="w-4 h-4" aria-hidden="true" />;
    default:
      return <Trophy className="w-4 h-4" aria-hidden="true" />;
  }
}

export function NearbyCourtsView({
  matches,
  selectedCategory,
  selectedCity,
  selectedSkill,
  searchQuery,
  maxDistanceKm,
  currentUserMatchIds,
  bannerNotice,
  onSelectCategory,
  onSelectCity,
  onSelectSkill,
  onSearchChange,
  onDistanceChange,
  onResetFilters,
  onOpenPostOpening,
  onOpenMatchLobby,
  onDismissNotice,
}: NearbyCourtsViewProps) {
  const cityMatches = matches.filter((m) => m.city === selectedCity);

  const countForCategory = (cat: SportCategory) => {
    const withinDist = cityMatches.filter((m) => m.distanceKm <= maxDistanceKm);
    if (cat === 'All') return withinDist.length;
    return withinDist.filter((m) => m.sport === cat).length;
  };

  const filteredMatches = cityMatches
    .filter((m) => {
      if (selectedCategory !== 'All' && m.sport !== selectedCategory) return false;
      if (selectedSkill !== 'All' && m.skillLevel !== selectedSkill) return false;
      if (m.distanceKm > maxDistanceKm) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${m.courtName} ${m.neighborhood} ${m.city} ${m.sport} ${m.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (a.createdByUser && !b.createdByUser) return -1;
      if (!a.createdByUser && b.createdByUser) return 1;
      return a.distanceKm - b.distanceKm;
    });

  const nearestOpenMatch = filteredMatches.find((m) => m.players.length < m.totalSpots) ?? filteredMatches[0];
  const featuredIndex = filteredMatches.findIndex((m) => m.featured);

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Confirmation Notice Banner (e.g. after posting or matching) */}
      {bannerNotice && (
        <div
          role="status"
          className="bg-light-surface-container-lowest border border-light-tertiary rounded px-4 py-3 flex items-center justify-between gap-4"
        >
          <p className="font-body text-[14px] text-light-on-surface">{bannerNotice}</p>
          <button
            type="button"
            onClick={onDismissNotice}
            className="font-label text-[12px] font-semibold uppercase text-light-tertiary hover:underline shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* TOP INTRODUCTION + POST 2v2 OPENING CTA */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h1 className="font-headline text-[28px] leading-[32px] md:text-[36px] md:leading-[40px] font-bold uppercase tracking-tight text-light-on-surface text-balance">
            Live 2v2 Openings &amp; Courts Near {selectedCity}
          </h1>
          <p className="font-body text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-light-on-surface-variant text-pretty">
            Filter courts and open doubles slots by sport category, maximum distance, and skill tier—or post your own missing-player alert.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          {nearestOpenMatch && (
            <button
              type="button"
              onClick={() => onOpenMatchLobby(nearestOpenMatch.id)}
              className="md:hidden inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-primary hover:bg-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Bolt className="w-4 h-4" aria-hidden="true" />
              <span>Join Nearest 2v2</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenPostOpening}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-primary hover:bg-light-primary-container hover:border-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <PlusCircle className="w-5 h-5" aria-hidden="true" />
            <span>Post 2v2 Opening</span>
          </button>
        </div>
      </section>

      {/* MOBILE DISTANCE RINGS STRIP (from App___Nearby_Matches.html) */}
      <section className="md:hidden flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-label text-[14px] font-semibold text-light-on-surface">
            Active Players by Distance
          </h2>
          <span className="font-label text-[12px] font-semibold text-light-tertiary tabular-nums">
            {filteredMatches.length} nearby
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
          {DISTANCE_RINGS.map((ringKm) => {
            const active = maxDistanceKm === ringKm;
            return (
              <button
                key={ringKm}
                type="button"
                onClick={() => onDistanceChange(ringKm)}
                className="flex flex-col items-center gap-1.5 shrink-0 min-w-[52px]"
              >
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-2 border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <User className="w-5 h-5" aria-hidden="true" />
                </span>
                <span
                  className={`font-mono text-[12px] font-medium tabular-nums ${
                    active ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
                  }`}
                >
                  {ringKm}KM
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* MAIN WORKSPACE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sport Category Sidebar */}
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
            <div className="flex items-center gap-2">
              <Menu className="w-5 h-5 text-light-primary" aria-hidden="true" />
              <span className="font-title text-[16px] font-semibold text-light-on-surface">
                Sports
              </span>
            </div>
            <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {SIDEBAR_CATEGORIES.length - 1} categories
            </span>
          </div>

          <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
            {SIDEBAR_CATEGORIES.map((cat) => {
              const selected = selectedCategory === cat.id;
              const count = countForCategory(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 min-h-[42px] rounded-sm font-label text-[14px] font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[13px] font-medium tabular-nums ${
                      selected ? 'text-light-on-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center & Right Area */}
        <div className="lg:col-span-9 flex flex-col gap-5">
          {/* City, Neighborhood Search, Skill Filter & Distance Bar */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-6">
                <label className="relative flex items-center">
                  <MapPin
                    className="w-5 h-5 text-light-primary absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={`Search court or street in ${selectedCity}`}
                    aria-label="Search neighborhood or court"
                    className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <div className="md:col-span-6 flex items-center gap-4">
                <Route className="w-5 h-5 text-light-tertiary shrink-0" aria-hidden="true" />
                <div className="flex-1 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                      Max Distance
                    </span>
                    <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
                      MAX: {maxDistanceKm} KM
                    </span>
                  </div>
                  <input
                    id="distance-range"
                    type="range"
                    min={1}
                    max={20}
                    value={Math.min(maxDistanceKm, 20)}
                    onChange={(e) => onDistanceChange(Number(e.target.value))}
                    aria-label="Maximum distance in kilometers"
                    className="w-full accent-[#A60729] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* City & Skill Tier Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-outline-variant">
              <div className="flex items-center gap-1.5" role="group" aria-label="Filter by city">
                {CITIES.map((city) => {
                  const active = selectedCity === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => onSelectCity(city)}
                      className={`px-3 py-1.5 min-h-[36px] rounded-sm font-label text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-light-on-surface text-light-surface-container-lowest'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by skill level">
                {SKILLS.map((skill) => {
                  const active = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => onSelectSkill(skill)}
                      className={`px-3 py-1.5 min-h-[36px] rounded-sm font-label text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {skill === 'All' ? 'All Skills' : skill}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Match Grid or Empty State */}
          {filteredMatches.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-8 text-center flex flex-col items-center gap-4">
              <p className="font-title text-[18px] font-semibold text-light-on-surface">
                No open 2v2 slots match these exact filters in {selectedCity}.
              </p>
              <p className="font-body text-[14px] text-light-on-surface-variant max-w-md">
                Try expanding your max distance slider, switching to All Skills, or post your own 2v2 opening so nearby players can join you.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-5 py-2.5 min-h-[44px] rounded border-2 border-light-on-surface font-label text-[13px] font-semibold uppercase text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={onOpenPostOpening}
                  className="px-5 py-2.5 min-h-[44px] rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold uppercase hover:bg-light-primary-container cursor-pointer"
                >
                  Post 2v2 Opening
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredMatches.map((match, index) => {
                const isJoined = currentUserMatchIds.includes(match.id);
                const isFull = match.players.length >= match.totalSpots;
                const isFeaturedCard =
                  (match.featured && index === featuredIndex) ||
                  (featuredIndex === -1 && filteredMatches.length >= 3 && index === 2);

                if (isFeaturedCard) {
                  return (
                    <article
                      key={match.id}
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col md:col-span-2"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                        <div className="md:col-span-5 h-48 md:h-full min-h-[210px] overflow-hidden bg-light-surface-container-low">
                          <CourtImage
                            src={match.imageUrl}
                            alt={match.courtName}
                            fallbackLabel={match.courtName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="md:col-span-7 p-5 flex flex-col justify-between gap-4">
                          <div className="flex flex-col gap-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h2 className="font-title text-[20px] leading-[26px] font-semibold text-light-on-surface">
                                  {match.courtName}
                                </h2>
                                <p className="font-body text-[12px] text-light-on-surface-variant">
                                  {match.sport} · {match.skillLevel} · {match.dateLabel} {match.timeSlot}
                                </p>
                              </div>
                              <span className="font-mono text-[13px] font-medium text-light-tertiary bg-light-surface-container-low px-2 py-0.5 rounded-sm tabular-nums shrink-0">
                                {match.distanceKm.toFixed(1)} KM
                              </span>
                            </div>
                            <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant text-pretty">
                              {match.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-3 pt-1">
                              <span className="font-label text-[12px] font-semibold bg-light-secondary-container text-light-on-secondary-container px-2 py-0.5 rounded-sm tabular-nums">
                                {match.rating.toFixed(1)} ★
                              </span>
                              <span className="font-mono text-[13px] font-medium text-light-on-surface-variant tabular-nums">
                                {match.openHours}
                              </span>
                              <span className="font-mono text-[13px] font-medium text-light-primary tabular-nums">
                                {match.players.length}/{match.totalSpots} Players
                              </span>
                            </div>
                          </div>
                          <footer className="flex items-center justify-between gap-3 pt-3 border-t border-light-outline-variant">
                            <span className="font-mono text-[13px] font-medium text-light-on-surface tabular-nums">
                              Rent: {match.rentRangeGel}
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenMatchLobby(match.id)}
                              className={`px-4 py-2 min-h-[40px] rounded font-label text-[12px] font-semibold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                                isJoined
                                  ? 'bg-light-tertiary text-light-on-tertiary hover:opacity-90'
                                  : isFull
                                    ? 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                              }`}
                            >
                              {isJoined ? 'Joined · View Lobby' : isFull ? 'Full · View Lobby' : 'Join 2v2'}
                            </button>
                          </footer>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={match.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col"
                  >
                    <div className="h-44 overflow-hidden bg-light-surface-container-low relative">
                      <CourtImage
                        src={match.imageUrl}
                        alt={match.courtName}
                        fallbackLabel={match.courtName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h2 className="font-title text-[20px] leading-[26px] font-semibold text-light-on-surface truncate">
                              {match.courtName}
                            </h2>
                            <p className="font-body text-[12px] text-light-on-surface-variant flex items-center gap-1.5">
                              <SportBadgeIcon sport={match.sport} />
                              <span>
                                {match.sport} · {match.skillLevel}
                              </span>
                            </p>
                          </div>
                          <span className="font-mono text-[13px] font-medium text-light-tertiary bg-light-surface-container-low px-2 py-0.5 rounded-sm tabular-nums shrink-0">
                            {match.distanceKm.toFixed(1)} KM
                          </span>
                        </div>

                        <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant text-balance">
                          {match.summary}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <span className="font-label text-[12px] font-semibold bg-light-secondary-container text-light-on-secondary-container px-2 py-0.5 rounded-sm tabular-nums">
                            {match.rating.toFixed(1)} ★
                          </span>
                          <span className="font-mono text-[13px] font-medium text-light-on-surface-variant tabular-nums">
                            {match.openHours}
                          </span>
                          <span className="font-mono text-[12px] font-semibold text-light-primary tabular-nums">
                            {match.players.length}/{match.totalSpots} Ready
                          </span>
                        </div>
                      </div>

                      <footer className="flex items-center justify-between gap-3 pt-3 border-t border-light-outline-variant">
                        <span className="font-mono text-[13px] font-medium text-light-on-surface tabular-nums">
                          Rent: {match.rentRangeGel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenMatchLobby(match.id)}
                          className={`px-4 py-2 min-h-[40px] rounded font-label text-[12px] font-semibold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                            isJoined
                              ? 'bg-light-tertiary text-light-on-tertiary hover:opacity-90'
                              : isFull
                                ? 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                          }`}
                        >
                          {isJoined ? 'Joined · View Lobby' : isFull ? 'Full · View Lobby' : 'Join 2v2'}
                        </button>
                      </footer>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
