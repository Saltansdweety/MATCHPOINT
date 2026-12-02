export type SportCategory =
  | 'All'
  | 'Padel'
  | 'Tennis'
  | 'Gym & Conditioning'
  | 'Swimming'
  | 'Basketball 2v2'
  | 'Pickleball'
  | 'Table Tennis';

export type BuilderSport =
  | 'Padel'
  | 'Tennis'
  | 'Pickleball'
  | 'Table Tennis'
  | 'Basketball 2v2'
  | 'Gym & Conditioning'
  | 'Swimming';

export type City = 'Tbilisi' | 'Kutaisi' | 'Batumi';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Professional';

export type ScreenId =
  | 'partner-finder'
  | 'nearby-courts'
  | 'match-lobby'
  | 'post-opening'
  | 'about'
  | 'profile';

export interface PlayerSlot {
  id: string;
  name: string;
  skill: SkillLevel;
  team: 'A' | 'B';
  isHost?: boolean;
  isCurrentUser?: boolean;
}

export interface SquadMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
}

export interface MatchOpening {
  id: string;
  courtName: string;
  neighborhood: string;
  city: City;
  sport: BuilderSport;
  distanceKm: number;
  rating: number;
  openHours: string;
  rentRangeGel: string;
  timeSlot: string;
  dateLabel: string;
  skillLevel: SkillLevel;
  summary: string;
  description: string;
  imageUrl: string;
  totalSpots: number;
  players: PlayerSlot[];
  messages: SquadMessage[];
  featured?: boolean;
  createdByUser?: boolean;
}

export interface MatchBuilderState {
  sport: BuilderSport;
  city: City;
  court: string;
  skill: SkillLevel;
  note: string;
}

export interface UserProfile {
  isAuthenticated: boolean;
  name: string;
  email: string;
  homeCity: City;
  primarySport: BuilderSport;
  skillLevel: SkillLevel;
  neighborhood: string;
}
