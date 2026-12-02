import { Search, Trophy } from 'lucide-react';
import type { City, ScreenId, UserProfile } from '../types/matchpoint';

interface HeaderProps {
  activeScreen: ScreenId;
  activeCity: City;
  user: UserProfile;
  onNavigate: (screen: ScreenId, anchor?: string) => void;
}

export function Header({ activeScreen, activeCity, user, onNavigate }: HeaderProps) {
  const isNearby = activeScreen === 'nearby-courts';
  const isFinder = activeScreen === 'partner-finder';
  const isAbout = activeScreen === 'about';

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 md:h-[68px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('partner-finder')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-sm bg-light-primary text-light-on-primary">
            <Trophy className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-[22px] md:text-[24px] leading-none font-semibold uppercase tracking-tight text-light-on-surface">
            MatchPoint
          </span>
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => onNavigate('partner-finder')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer py-1 border-b-2 ${
              isFinder
                ? 'text-light-primary border-light-primary'
                : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
            }`}
          >
            Partner Finder
          </button>
          <button
            type="button"
            onClick={() => onNavigate('nearby-courts')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer py-1 border-b-2 ${
              isNearby
                ? 'text-light-primary border-light-primary'
                : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
            }`}
          >
            Nearby Courts &amp; 2v2
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer py-1 border-b-2 ${
              isAbout
                ? 'text-light-primary border-light-primary'
                : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
            }`}
          >
            Who are we?
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about', 'how-it-works')}
            className="font-label text-[14px] font-semibold whitespace-nowrap shrink-0 text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer py-1 border-b-2 border-transparent"
          >
            How it works
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          {isFinder && (
            <button
              type="button"
              onClick={() => onNavigate('nearby-courts')}
              aria-label="Search nearby courts"
              className="md:hidden inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          {isNearby && (
            <span className="md:hidden font-mono text-[12px] font-medium text-light-primary bg-light-surface-container px-2.5 py-1 rounded-sm uppercase tabular-nums">
              {activeCity}
            </span>
          )}
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-semibold border-2 border-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {user.isAuthenticated ? user.name : isNearby ? 'Login' : 'Sign Up'}
          </button>
        </div>
      </div>
    </header>
  );
}
