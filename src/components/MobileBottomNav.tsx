import { PlusCircle, Trophy, User, Users } from 'lucide-react';
import type { ScreenId } from '../types/matchpoint';

interface MobileBottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export function MobileBottomNav({ activeScreen, onNavigate }: MobileBottomNavProps) {
  const items: { id: ScreenId; label: string; icon: typeof Users }[] = [
    { id: 'nearby-courts', label: 'Join', icon: Users },
    { id: 'partner-finder', label: 'Partner', icon: Trophy },
    { id: 'post-opening', label: 'Post', icon: PlusCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant h-14 px-2 grid grid-cols-4 items-center"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active =
          activeScreen === item.id ||
          (activeScreen === 'match-lobby' && item.id === 'nearby-courts');
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
              active
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} aria-hidden="true" />
            <span className="font-label text-[11px] font-semibold leading-none">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
