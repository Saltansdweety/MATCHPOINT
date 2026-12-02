import { useState } from 'react';
import { ArrowRight, CheckCircle2, LogOut, UserCheck } from 'lucide-react';
import type {
  BuilderSport,
  City,
  MatchOpening,
  SkillLevel,
  UserProfile,
} from '../types/matchpoint';

interface ProfileAuthViewProps {
  user: UserProfile;
  joinedMatches: MatchOpening[];
  postedMatches: MatchOpening[];
  onSaveProfile: (profile: UserProfile, goToNearby?: boolean) => void;
  onSignOut: () => void;
  onOpenMatchLobby: (matchId: string) => void;
  onLeaveMatch: (matchId: string) => void;
}

const CITIES: City[] = ['Tbilisi', 'Kutaisi', 'Batumi'];
const SKILLS: SkillLevel[] = ['Beginner', 'Intermediate', 'Professional'];
const SPORTS: BuilderSport[] = [
  'Padel',
  'Tennis',
  'Basketball 2v2',
  'Pickleball',
  'Table Tennis',
  'Gym & Conditioning',
  'Swimming',
];

export function ProfileAuthView({
  user,
  joinedMatches,
  postedMatches,
  onSaveProfile,
  onSignOut,
  onOpenMatchLobby,
  onLeaveMatch,
}: ProfileAuthViewProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [homeCity, setHomeCity] = useState<City>(user.homeCity);
  const [primarySport, setPrimarySport] = useState<BuilderSport>(user.primarySport);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(user.skillLevel);
  const [neighborhood, setNeighborhood] = useState(user.neighborhood);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (goToNearby: boolean) => {
    if (!name.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError(null);
    setSavedNotice(true);
    onSaveProfile(
      {
        isAuthenticated: true,
        name: name.trim(),
        email: email.trim(),
        homeCity,
        primarySport,
        skillLevel,
        neighborhood: neighborhood.trim() || `${homeCity} Center`,
      },
      goToNearby
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Quick Sign-Up / Athlete Profile Form */}
      <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div>
            <span className="font-label text-[12px] font-semibold uppercase tracking-wider text-light-primary">
              {user.isAuthenticated ? 'Athlete Profile' : 'Quick 30-Second Sign-Up'}
            </span>
            <h1 className="font-headline text-[32px] leading-[36px] font-bold uppercase text-light-on-surface mt-1">
              {user.isAuthenticated ? `Welcome, ${user.name}` : 'Create Your MatchPoint Profile'}
            </h1>
          </div>

          {user.isAuthenticated && (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded border border-light-outline-variant text-light-on-surface font-label text-[12px] font-semibold uppercase hover:border-light-primary cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-sm bg-light-error-container text-light-on-error-container font-body text-[13px]"
          >
            {error}
          </div>
        )}

        {savedNotice && !error && (
          <div
            role="status"
            className="flex items-center gap-2 p-3 rounded-sm bg-light-surface-container-low border border-light-tertiary text-light-tertiary font-label text-[13px] font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Profile saved. Your default sport and city are synced across MatchPoint.</span>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(true);
          }}
          className="flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">
                Full Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">
                Email Address
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">
                Home City
              </span>
              <select
                value={homeCity}
                onChange={(e) => setHomeCity(e.target.value as City)}
                className="px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">
                Preferred District / Street
              </span>
              <input
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">
                Primary Sport
              </span>
              <select
                value={primarySport}
                onChange={(e) => setPrimarySport(e.target.value as BuilderSport)}
                className="px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              >
                {SPORTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">
                Skill Tier
              </span>
              <select
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
                className="px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              >
                {SKILLS.map((sk) => (
                  <option key={sk} value={sk}>
                    {sk}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-primary hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>{user.isAuthenticated ? 'Save & Find Nearby Matches' : 'Complete Sign-Up & Match'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleSubmit(false)}
              className="px-5 py-3 min-h-[44px] rounded border-2 border-light-on-surface text-light-on-surface font-label text-[14px] font-semibold uppercase hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              Save Only
            </button>
          </div>
        </form>
      </section>

      {/* Right: Joined & Posted Matches */}
      <aside className="lg:col-span-5 flex flex-col gap-6">
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
            <h2 className="font-headline text-[22px] leading-[26px] font-bold uppercase text-light-on-surface">
              Your Joined 2v2 Matches
            </h2>
            <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
              {joinedMatches.length}
            </span>
          </div>

          {joinedMatches.length === 0 ? (
            <p className="font-body text-[13px] text-light-on-surface-variant">
              You have not joined any 2v2 lobbies yet. Open Nearby Courts &amp; 2v2 to claim a missing spot.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {joinedMatches.map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-title text-[15px] font-semibold text-light-on-surface truncate">
                      {m.courtName}
                    </p>
                    <p className="font-body text-[12px] text-light-on-surface-variant">
                      {m.sport} · {m.dateLabel} {m.timeSlot} · {m.players.length}/{m.totalSpots}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenMatchLobby(m.id)}
                      className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-[11px] font-semibold uppercase cursor-pointer"
                    >
                      Lobby
                    </button>
                    <button
                      type="button"
                      onClick={() => onLeaveMatch(m.id)}
                      className="px-2.5 py-1.5 rounded border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-[11px] font-semibold uppercase cursor-pointer"
                    >
                      Leave
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
            <h2 className="font-headline text-[22px] leading-[26px] font-bold uppercase text-light-on-surface">
              Your Posted Openings
            </h2>
            <UserCheck className="w-4 h-4 text-light-tertiary" aria-hidden="true" />
          </div>

          {postedMatches.length === 0 ? (
            <p className="font-body text-[13px] text-light-on-surface-variant">
              No custom openings posted yet.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {postedMatches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onOpenMatchLobby(m.id)}
                  className="text-left p-3.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-title text-[15px] font-semibold text-light-on-surface truncate">
                      {m.courtName}
                    </p>
                    <p className="font-body text-[12px] text-light-on-surface-variant">
                      {m.sport} · {m.dateLabel} {m.timeSlot} · {m.players.length}/{m.totalSpots}
                    </p>
                  </div>
                  <span className="font-label text-[11px] font-semibold uppercase text-light-primary shrink-0">
                    Manage →
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </aside>
    </div>
  );
}
