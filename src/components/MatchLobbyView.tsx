import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Send,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import type { MatchOpening, PlayerSlot, UserProfile } from '../types/matchpoint';
import { CourtImage } from './CourtImage';

interface MatchLobbyViewProps {
  match: MatchOpening;
  user: UserProfile;
  isJoined: boolean;
  onBack: () => void;
  onToggleJoin: (matchId: string, playerName?: string) => void;
  onAddMessage: (matchId: string, text: string) => void;
  onGoToProfile: () => void;
}

export function MatchLobbyView({
  match,
  user,
  isJoined,
  onBack,
  onToggleJoin,
  onAddMessage,
  onGoToProfile,
}: MatchLobbyViewProps) {
  const [guestName, setGuestName] = useState(user.name);
  const [chatText, setChatText] = useState('');

  const spotsRemaining = Math.max(0, match.totalSpots - match.players.length);
  const isFull = spotsRemaining === 0;

  const teamA = match.players.filter((p) => p.team === 'A');
  const teamB = match.players.filter((p) => p.team === 'B');

  const renderSlotCard = (slot: PlayerSlot | undefined, slotLabel: string) => {
    if (slot) {
      return (
        <div
          className={`p-3.5 rounded-sm border flex items-center justify-between gap-3 ${
            slot.isCurrentUser
              ? 'bg-light-surface-container border-light-primary'
              : 'bg-light-surface-container-low border-light-outline-variant'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                slot.isCurrentUser
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
              }`}
            >
              <UserCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-title text-[15px] font-semibold text-light-on-surface truncate">
                {slot.name} {slot.isCurrentUser ? '(You)' : ''}
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant">
                {slot.skill} {slot.isHost ? '· Host' : ''}
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] font-semibold uppercase text-light-tertiary shrink-0">
            Locked
          </span>
        </div>
      );
    }

    return (
      <div className="p-3.5 rounded-sm border border-dashed border-light-primary/60 bg-light-surface-container-lowest flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
            <UserPlus className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-title text-[15px] font-semibold text-light-primary">
              Open {slotLabel} Spot
            </p>
            <p className="font-body text-[12px] text-light-on-surface-variant">
              Looking for {match.skillLevel} player
            </p>
          </div>
        </div>
        <span className="font-mono text-[11px] font-semibold uppercase text-light-primary">
          Available
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Back navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-[13px] font-semibold hover:border-light-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Nearby Courts</span>
        </button>

        <span className="font-mono text-[13px] font-semibold text-light-tertiary tabular-nums">
          {match.distanceKm.toFixed(1)} KM AWAY · {match.city.toUpperCase()}
        </span>
      </div>

      {/* Main Split Lobby */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Court Photo, Info & 2v2 Roster */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden">
            <div className="h-56 sm:h-64 overflow-hidden bg-light-surface-container-low">
              <CourtImage
                src={match.imageUrl}
                alt={match.courtName}
                fallbackLabel={match.courtName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 md:p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-label text-[12px] font-semibold uppercase tracking-wider text-light-primary">
                    {match.sport} · {match.skillLevel} Tier
                  </p>
                  <h1 className="font-headline text-[32px] leading-[36px] font-bold uppercase text-light-on-surface mt-1">
                    {match.courtName}
                  </h1>
                </div>
                <span className="font-label text-[13px] font-semibold bg-light-secondary-container text-light-on-secondary-container px-2.5 py-1 rounded-sm tabular-nums">
                  {match.rating.toFixed(1)} ★
                </span>
              </div>

              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                {match.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-light-outline-variant">
                <div className="flex items-center gap-2 text-light-on-surface">
                  <Calendar className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[13px] tabular-nums">
                    {match.dateLabel} · {match.timeSlot}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-light-on-surface">
                  <MapPin className="w-4 h-4 text-light-tertiary shrink-0" aria-hidden="true" />
                  <span className="font-body text-[13px] truncate">{match.neighborhood}</span>
                </div>
                <div className="flex items-center gap-2 text-light-on-surface">
                  <Clock className="w-4 h-4 text-light-on-surface-variant shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[13px] tabular-nums">{match.openHours}</span>
                </div>
              </div>
            </div>
          </article>

          {/* 2v2 Roster */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div>
                <h2 className="font-headline text-[24px] leading-[28px] font-bold uppercase text-light-on-surface">
                  2v2 Court Roster
                </h2>
                <p className="font-body text-[13px] text-light-on-surface-variant">
                  {spotsRemaining === 0
                    ? 'All 4 spots locked in — match is ready to play.'
                    : `${spotsRemaining} open slot remaining to lock the court.`}
                </p>
              </div>
              <span className="font-mono text-[14px] font-semibold text-light-primary tabular-nums">
                {match.players.length}/{match.totalSpots} READY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2.5">
                <span className="font-label text-[12px] font-semibold uppercase tracking-wider text-light-on-surface-variant">
                  Team A
                </span>
                {renderSlotCard(teamA[0], 'Team A')}
                {renderSlotCard(teamA[1], 'Team A')}
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-label text-[12px] font-semibold uppercase tracking-wider text-light-on-surface-variant">
                  Team B
                </span>
                {renderSlotCard(teamB[0], 'Team B')}
                {renderSlotCard(teamB[1], 'Team B')}
              </div>
            </div>
          </section>
        </div>

        {/* Right: Claim Spot + Squad Chat */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <section className="bg-light-surface-container-lowest border-2 border-light-on-surface rounded p-5 md:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[13px] font-semibold uppercase text-light-on-surface-variant">
                Court Rent Split
              </span>
              <span className="font-mono text-[16px] font-semibold text-light-on-surface tabular-nums">
                {match.rentRangeGel}
              </span>
            </div>

            {!isJoined && !isFull && !user.isAuthenticated && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="lobby-player-name"
                  className="font-label text-[13px] font-semibold text-light-on-surface"
                >
                  Your Display Name
                </label>
                <input
                  id="lobby-player-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[14px] focus:outline-none focus:border-light-primary"
                />
                <button
                  type="button"
                  onClick={onGoToProfile}
                  className="self-start font-label text-[12px] font-semibold text-light-primary hover:underline cursor-pointer"
                >
                  Or sign in / customize athlete profile →
                </button>
              </div>
            )}

            {isJoined ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-sm bg-light-surface-container-low border border-light-tertiary text-light-tertiary">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-label text-[13px] font-semibold">
                    You have confirmed your spot in this 2v2 match.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleJoin(match.id)}
                  className="w-full px-5 py-3 min-h-[44px] rounded border-2 border-light-on-surface text-light-on-surface font-label text-[14px] font-semibold uppercase hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  Leave Match Spot
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={isFull}
                onClick={() => onToggleJoin(match.id, guestName.trim() || user.name)}
                className={`w-full px-5 py-3.5 min-h-[48px] rounded font-label text-[14px] font-semibold uppercase tracking-wide transition-colors ${
                  isFull
                    ? 'bg-light-surface-container-high text-light-on-surface-variant border border-light-outline-variant cursor-not-allowed'
                    : 'bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container cursor-pointer'
                }`}
              >
                {isFull ? 'Match Roster Full (4/4)' : 'Confirm My 2v2 Spot'}
              </button>
            )}

            <div className="flex items-center gap-2 text-light-on-surface-variant pt-1">
              <ShieldCheck className="w-4 h-4 text-light-tertiary shrink-0" aria-hidden="true" />
              <span className="font-body text-[12px]">
                Pay your court share directly at the venue desk upon arrival.
              </span>
            </div>
          </section>

          {/* Squad Coordination Messages */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 md:p-6 flex flex-col gap-4">
            <h2 className="font-headline text-[22px] leading-[26px] font-bold uppercase text-light-on-surface">
              Squad Notes
            </h2>

            <div className="flex flex-col gap-2.5 max-h-64 overflow-y-auto">
              {match.messages.length === 0 ? (
                <p className="font-body text-[13px] text-light-on-surface-variant py-3">
                  No notes yet. Let your teammates know if you are bringing extra balls or arriving early.
                </p>
              ) : (
                match.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-3 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[12px] font-semibold text-light-on-surface">
                        {msg.sender}
                      </span>
                      <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                        {msg.time}
                      </span>
                    </div>
                    <p className="font-body text-[13px] text-light-on-surface-variant">
                      {msg.text}
                    </p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatText.trim()) return;
                onAddMessage(match.id, chatText.trim());
                setChatText('');
              }}
              className="flex items-center gap-2 pt-2 border-t border-light-outline-variant"
            >
              <input
                type="text"
                value={chatText}
                onChange={(e) => setChatText(e.target.value)}
                placeholder="Write a note to the squad..."
                aria-label="Squad note"
                className="flex-1 px-3 py-2.5 min-h-[42px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[13px] focus:outline-none focus:border-light-primary"
              />
              <button
                type="submit"
                aria-label="Send note"
                className="inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
