import { useEffect, useMemo, useState } from 'react';
import { AboutView } from './components/AboutView';
import { Header } from './components/Header';
import { MatchLobbyView } from './components/MatchLobbyView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { NearbyCourtsView } from './components/NearbyCourtsView';
import { PartnerFinderView } from './components/PartnerFinderView';
import { PostMatchView } from './components/PostMatchView';
import { ProfileAuthView } from './components/ProfileAuthView';
import {
  COURTS_BY_CITY,
  INITIAL_MATCH_OPENINGS,
  INITIAL_USER_PROFILE,
} from './data/matchesData';
import type {
  City,
  MatchBuilderState,
  MatchOpening,
  ScreenId,
  SkillLevel,
  SportCategory,
  UserProfile,
} from './types/matchpoint';

const STORAGE_KEYS = {
  matches: 'matchpoint_matches_v1',
  user: 'matchpoint_user_v1',
  joined: 'matchpoint_joined_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('partner-finder');
  const [matches, setMatches] = useState<MatchOpening[]>(() =>
    readStorage(STORAGE_KEYS.matches, INITIAL_MATCH_OPENINGS)
  );
  const [user, setUser] = useState<UserProfile>(() =>
    readStorage(STORAGE_KEYS.user, INITIAL_USER_PROFILE)
  );
  const [joinedMatchIds, setJoinedMatchIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.joined, [])
  );

  // Partner Finder interactive builder state
  const [builder, setBuilder] = useState<MatchBuilderState>({
    sport: 'Padel',
    city: 'Tbilisi',
    court: COURTS_BY_CITY.Tbilisi[0],
    skill: 'Intermediate',
    note: 'Missing 1 player for 2v2 padel tonight at 19:30 — intermediate pace',
  });

  // Nearby Courts & 2v2 workspace filter state
  const [nearbyCategory, setNearbyCategory] = useState<SportCategory>('All');
  const [nearbyCity, setNearbyCity] = useState<City>('Tbilisi');
  const [nearbySkill, setNearbySkill] = useState<SkillLevel | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(5);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  // Active match lobby ID
  const [selectedMatchId, setSelectedMatchId] = useState<string>(
    INITIAL_MATCH_OPENINGS[0].id
  );

  // Persist state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.matches, JSON.stringify(matches));
    } catch {
      // Ignore quota errors
    }
  }, [matches]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {
      // Ignore quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.joined, JSON.stringify(joinedMatchIds));
    } catch {
      // Ignore quota errors
    }
  }, [joinedMatchIds]);

  // Sync browser back/forward with hash routes
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('lobby/')) {
        const id = hash.slice('lobby/'.length);
        setSelectedMatchId(id);
        setActiveScreen('match-lobby');
      } else if (
        hash === 'partner-finder' ||
        hash === 'nearby-courts' ||
        hash === 'post-opening' ||
        hash === 'about' ||
        hash === 'profile'
      ) {
        setActiveScreen(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigate = (screen: ScreenId, anchorOrMatchId?: string) => {
    setActiveScreen(screen);
    if (screen === 'match-lobby' && anchorOrMatchId) {
      setSelectedMatchId(anchorOrMatchId);
      window.location.hash = `lobby/${anchorOrMatchId}`;
    } else {
      window.location.hash = screen;
    }

    if (screen === 'about' && anchorOrMatchId === 'how-it-works') {
      window.setTimeout(() => {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const featuredHeroMatch = useMemo(() => {
    return (
      matches.find((m) => m.city === builder.city && m.sport === builder.sport) ??
      matches.find((m) => m.city === builder.city) ??
      matches[0]
    );
  }, [matches, builder.city, builder.sport]);

  const activeLobbyMatch = useMemo(() => {
    return matches.find((m) => m.id === selectedMatchId) ?? matches[0];
  }, [matches, selectedMatchId]);

  const handleUpdateBuilder = (patch: Partial<MatchBuilderState>) => {
    setBuilder((prev) => ({ ...prev, ...patch }));
  };

  const handleFindPartnerCta = () => {
    if (!user.isAuthenticated) {
      navigate('profile');
    } else {
      setNearbyCity(builder.city);
      setNearbyCategory(builder.sport);
      setNearbySkill(builder.skill);
      setMaxDistanceKm(10);
      setSearchQuery('');
      navigate('nearby-courts');
    }
  };

  const handleSubmitMatchBuilder = () => {
    setNearbyCity(builder.city);
    setNearbyCategory(builder.sport);
    setNearbySkill(builder.skill);
    setMaxDistanceKm(10);
    setSearchQuery('');
    setBannerNotice(
      `Showing ${builder.skill} ${builder.sport} courts & 2v2 openings in ${builder.city} (preferred: ${builder.court.split('(')[0].trim()}).`
    );
    navigate('nearby-courts');
  };

  const handleToggleJoinMatch = (matchId: string, customPlayerName?: string) => {
    const alreadyJoined = joinedMatchIds.includes(matchId);
    const displayName = customPlayerName?.trim() || user.name;

    if (alreadyJoined) {
      setJoinedMatchIds((prev) => prev.filter((id) => id !== matchId));
      setMatches((prev) =>
        prev.map((m) =>
          m.id === matchId
            ? {
                ...m,
                players: m.players.filter((p) => !p.isCurrentUser),
              }
            : m
        )
      );
    } else {
      setJoinedMatchIds((prev) => [...prev, matchId]);
      setMatches((prev) =>
        prev.map((m) => {
          if (m.id !== matchId || m.players.length >= m.totalSpots) return m;
          const teamACount = m.players.filter((p) => p.team === 'A').length;
          return {
            ...m,
            players: [
              ...m.players,
              {
                id: `user-${Date.now()}`,
                name: displayName,
                skill: user.skillLevel,
                team: teamACount < 2 ? 'A' : 'B',
                isCurrentUser: true,
              },
            ],
          };
        })
      );
    }
  };

  const handleAddLobbyMessage = (matchId: string, text: string) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setMatches((prev) =>
      prev.map((m) =>
        m.id === matchId
          ? {
              ...m,
              messages: [
                ...m.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: user.name,
                  text,
                  time: `${hh}:${mm}`,
                },
              ],
            }
          : m
      )
    );
  };

  const handleCreateMatch = (newMatch: MatchOpening) => {
    setMatches((prev) => [newMatch, ...prev]);
    setJoinedMatchIds((prev) => [...prev, newMatch.id]);
    setNearbyCity(newMatch.city);
    setNearbyCategory(newMatch.sport);
    setNearbySkill('All');
    setMaxDistanceKm(10);
    setSearchQuery('');
    setBannerNotice(
      `Published "${newMatch.courtName}" (${newMatch.sport} · ${newMatch.timeSlot}). Players in ${newMatch.city} can now claim the open slot.`
    );
    navigate('nearby-courts');
  };

  const handleSaveProfile = (profile: UserProfile, goToNearby = false) => {
    setUser(profile);
    setBuilder((prev) => ({
      ...prev,
      city: profile.homeCity,
      sport: profile.primarySport,
      skill: profile.skillLevel,
      court: COURTS_BY_CITY[profile.homeCity][0],
    }));
    if (goToNearby) {
      setNearbyCity(profile.homeCity);
      setNearbyCategory(profile.primarySport);
      setNearbySkill(profile.skillLevel);
      setMaxDistanceKm(10);
      setBannerNotice(
        `Signed in as ${profile.name}. Filtered ${profile.primarySport} openings in ${profile.homeCity}.`
      );
      navigate('nearby-courts');
    }
  };

  const handleSignOut = () => {
    setUser((prev) => ({ ...prev, isAuthenticated: false }));
  };

  const handleResetFilters = () => {
    setNearbyCategory('All');
    setNearbySkill('All');
    setSearchQuery('');
    setMaxDistanceKm(20);
  };

  const joinedMatches = useMemo(
    () => matches.filter((m) => joinedMatchIds.includes(m.id)),
    [matches, joinedMatchIds]
  );

  const postedMatches = useMemo(
    () => matches.filter((m) => m.createdByUser),
    [matches]
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface pb-16 md:pb-0">
      <Header
        activeScreen={activeScreen}
        activeCity={activeScreen === 'nearby-courts' ? nearbyCity : builder.city}
        user={user}
        onNavigate={navigate}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-9">
        {activeScreen === 'partner-finder' && (
          <PartnerFinderView
            builder={builder}
            featuredMatch={featuredHeroMatch}
            isAuthenticated={user.isAuthenticated}
            onUpdateBuilder={handleUpdateBuilder}
            onFindPartnerCta={handleFindPartnerCta}
            onSubmitMatchBuilder={handleSubmitMatchBuilder}
            onOpenMatchLobby={(id) => navigate('match-lobby', id)}
          />
        )}

        {activeScreen === 'nearby-courts' && (
          <NearbyCourtsView
            matches={matches}
            selectedCategory={nearbyCategory}
            selectedCity={nearbyCity}
            selectedSkill={nearbySkill}
            searchQuery={searchQuery}
            maxDistanceKm={maxDistanceKm}
            currentUserMatchIds={joinedMatchIds}
            bannerNotice={bannerNotice}
            onSelectCategory={setNearbyCategory}
            onSelectCity={(city) => {
              setNearbyCity(city);
              setSearchQuery('');
            }}
            onSelectSkill={setNearbySkill}
            onSearchChange={setSearchQuery}
            onDistanceChange={setMaxDistanceKm}
            onResetFilters={handleResetFilters}
            onOpenPostOpening={() => navigate('post-opening')}
            onOpenMatchLobby={(id) => navigate('match-lobby', id)}
            onDismissNotice={() => setBannerNotice(null)}
          />
        )}

        {activeScreen === 'match-lobby' && (
          <MatchLobbyView
            match={activeLobbyMatch}
            user={user}
            isJoined={joinedMatchIds.includes(activeLobbyMatch.id)}
            onBack={() => navigate('nearby-courts')}
            onToggleJoin={handleToggleJoinMatch}
            onAddMessage={handleAddLobbyMessage}
            onGoToProfile={() => navigate('profile')}
          />
        )}

        {activeScreen === 'post-opening' && (
          <PostMatchView
            defaultCity={nearbyCity}
            defaultSport={builder.sport}
            defaultSkill={builder.skill}
            user={user}
            onCancel={() => navigate('nearby-courts')}
            onCreateMatch={handleCreateMatch}
          />
        )}

        {activeScreen === 'about' && <AboutView onNavigate={navigate} />}

        {activeScreen === 'profile' && (
          <ProfileAuthView
            user={user}
            joinedMatches={joinedMatches}
            postedMatches={postedMatches}
            onSaveProfile={handleSaveProfile}
            onSignOut={handleSignOut}
            onOpenMatchLobby={(id) => navigate('match-lobby', id)}
            onLeaveMatch={(id) => handleToggleJoinMatch(id)}
          />
        )}
      </main>

      <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[14px] text-light-on-surface-variant text-center sm:text-left">
            MatchPoint · Skill-based 2v2 sports matchmaking across Tbilisi, Kutaisi &amp; Batumi
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('about')}
              className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer whitespace-nowrap"
            >
              Who are we?
            </button>
            <button
              type="button"
              onClick={() => navigate('about', 'how-it-works')}
              className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer whitespace-nowrap"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => navigate('nearby-courts')}
              className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer whitespace-nowrap"
            >
              Nearby Courts &amp; 2v2
            </button>
          </div>
        </div>
      </footer>

      <MobileBottomNav activeScreen={activeScreen} onNavigate={navigate} />
    </div>
  );
}
