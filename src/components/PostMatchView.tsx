import { useState } from 'react';
import { ArrowLeft, PlusCircle } from 'lucide-react';
import { COURTS_BY_CITY, SPORT_IMAGE_MAP } from '../data/matchesData';
import type {
  BuilderSport,
  City,
  MatchOpening,
  SkillLevel,
  UserProfile,
} from '../types/matchpoint';

interface PostMatchViewProps {
  defaultCity: City;
  defaultSport: BuilderSport;
  defaultSkill: SkillLevel;
  user: UserProfile;
  onCancel: () => void;
  onCreateMatch: (newMatch: MatchOpening) => void;
}

const SPORTS: BuilderSport[] = [
  'Padel',
  'Tennis',
  'Basketball 2v2',
  'Pickleball',
  'Table Tennis',
  'Gym & Conditioning',
  'Swimming',
];

const CITIES: City[] = ['Tbilisi', 'Kutaisi', 'Batumi'];
const SKILLS: SkillLevel[] = ['Beginner', 'Intermediate', 'Professional'];

export function PostMatchView({
  defaultCity,
  defaultSport,
  defaultSkill,
  user,
  onCancel,
  onCreateMatch,
}: PostMatchViewProps) {
  const [city, setCity] = useState<City>(defaultCity);
  const [sport, setSport] = useState<BuilderSport>(defaultSport);
  const [courtName, setCourtName] = useState<string>(COURTS_BY_CITY[defaultCity][0]);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(defaultSkill);
  const [dateLabel, setDateLabel] = useState('Tonight');
  const [timeSlot, setTimeSlot] = useState('20:00');
  const [currentPlayers, setCurrentPlayers] = useState<number>(3);
  const [rentRangeGel, setRentRangeGel] = useState('40–55 GEL');
  const [note, setNote] = useState(
    'Booked court for 90 mins — missing 1 player to lock our 2v2 match.'
  );
  const [hostName, setHostName] = useState(user.name);
  const [error, setError] = useState<string | null>(null);

  const handleCityChange = (nextCity: City) => {
    setCity(nextCity);
    setCourtName(COURTS_BY_CITY[nextCity][0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courtName.trim() || !note.trim()) {
      setError('Please choose a court and describe what player you need.');
      return;
    }

    const spotsOpen = 4 - currentPlayers;
    const cleanHost = hostName.trim() || user.name;
    const players = [
      {
        id: `host-${Date.now()}`,
        name: cleanHost,
        skill: skillLevel,
        team: 'A' as const,
        isHost: true,
        isCurrentUser: true,
      },
    ];
    if (currentPlayers >= 2) {
      players.push({
        id: `mate-1-${Date.now()}`,
        name: 'Partner #2',
        skill: skillLevel,
        team: 'A',
        isHost: false,
        isCurrentUser: false,
      });
    }
    if (currentPlayers >= 3) {
      players.push({
        id: `mate-2-${Date.now()}`,
        name: 'Opponent #3',
        skill: skillLevel,
        team: 'B' as unknown as 'A',
        isHost: false,
        isCurrentUser: false,
      });
    }

    const newMatch: MatchOpening = {
      id: `custom-${Date.now()}`,
      courtName: courtName.split('(')[0].trim(),
      neighborhood:
        city === 'Tbilisi'
          ? 'Chavchavadze Ave, Vake'
          : city === 'Kutaisi'
            ? 'Central Park, Kutaisi'
            : 'Boulevard, Batumi',
      city,
      sport,
      distanceKm: 0.9,
      rating: 4.9,
      openHours: 'Open 08:00–23:00',
      rentRangeGel: rentRangeGel.trim() || '40 GEL',
      timeSlot,
      dateLabel,
      skillLevel,
      summary: `${spotsOpen} ${skillLevel} slot${spotsOpen > 1 ? 's' : ''} for 2v2 • ${timeSlot}`,
      description: note.trim(),
      imageUrl: SPORT_IMAGE_MAP[sport],
      totalSpots: 4,
      players: players.map((p, idx) => ({
        ...p,
        team: idx < 2 ? 'A' : 'B',
      })),
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: cleanHost,
          text: note.trim(),
          time: 'Just now',
        },
      ],
      createdByUser: true,
    };

    onCreateMatch(newMatch);
  };

  return (
    <div className="max-w-3xl mx-auto w-full flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-[13px] font-semibold hover:border-light-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Nearby Courts</span>
        </button>
      </div>

      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-8 flex flex-col gap-6">
        <div className="border-b border-light-outline-variant pb-4">
          <h1 className="font-headline text-[32px] leading-[36px] font-bold uppercase text-light-on-surface">
            Post a 2v2 Opening
          </h1>
          <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
            Publish your missing-player alert so skill-matched athletes in {city} can claim the spot immediately.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-sm bg-light-error-container text-light-on-error-container font-body text-[13px]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Sport */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-[14px] font-semibold text-light-on-surface">
              Sport Category
            </span>
            <div className="flex flex-wrap gap-2">
              {SPORTS.map((item) => {
                const active = sport === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSport(item)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-sm font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-2 border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* City & Court */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[14px] font-semibold text-light-on-surface">
                City
              </span>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleCityChange(c)}
                    className={`px-4 py-2 min-h-[42px] rounded-sm font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                      city === c
                        ? 'bg-light-primary text-light-on-primary border-2 border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-court"
                className="font-label text-[14px] font-semibold text-light-on-surface"
              >
                Court / Venue
              </label>
              <select
                id="post-court"
                value={courtName}
                onChange={(e) => setCourtName(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              >
                {COURTS_BY_CITY[city].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Skill, Players Already In, Date & Time */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-skill"
                className="font-label text-[14px] font-semibold text-light-on-surface"
              >
                Skill Tier
              </label>
              <select
                id="post-skill"
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              >
                {SKILLS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-date"
                className="font-label text-[14px] font-semibold text-light-on-surface"
              >
                Day
              </label>
              <select
                id="post-date"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              >
                <option value="Tonight">Tonight</option>
                <option value="Tomorrow">Tomorrow</option>
                <option value="This Weekend">This Weekend</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-time"
                className="font-label text-[14px] font-semibold text-light-on-surface"
              >
                Start Time
              </label>
              <input
                id="post-time"
                type="time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-mono text-[14px] focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-players"
                className="font-label text-[14px] font-semibold text-light-on-surface"
              >
                Players Already Locked
              </label>
              <select
                id="post-players"
                value={currentPlayers}
                onChange={(e) => setCurrentPlayers(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-mono text-[14px] focus:outline-none focus:border-light-primary"
              >
                <option value={3}>3/4 (Missing 1)</option>
                <option value={2}>2/4 (Missing 2)</option>
                <option value={1}>1/4 (Missing 3)</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-rent"
                className="font-label text-[14px] font-semibold text-light-on-surface"
              >
                Estimated Rent (GEL)
              </label>
              <input
                id="post-rent"
                type="text"
                value={rentRangeGel}
                onChange={(e) => setRentRangeGel(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-mono text-[14px] focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-host"
                className="font-label text-[14px] font-semibold text-light-on-surface"
              >
                Host Name
              </label>
              <input
                id="post-host"
                type="text"
                value={hostName}
                onChange={(e) => setHostName(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="post-note"
              className="font-label text-[14px] font-semibold text-light-on-surface"
            >
              Match Details &amp; Partner Preference
            </label>
            <textarea
              id="post-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 min-h-[44px] rounded border border-light-outline-variant font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold uppercase tracking-wide border-2 border-light-primary hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>Publish 2v2 Opening</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
