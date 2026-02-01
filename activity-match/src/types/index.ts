export type RelationshipType = 'couple' | 'friends' | 'siblings' | 'family';

export interface Activity {
  id: string;
  title: string;
  description: string;
  emoji: string;
  category: ActivityCategory;
  duration: 'short' | 'medium' | 'long';
  cost: 'free' | 'cheap' | 'moderate' | 'expensive';
  energy: 'low' | 'medium' | 'high';
  indoor: boolean;
  tags: string[];
}

export type ActivityCategory =
  | 'food'
  | 'outdoors'
  | 'entertainment'
  | 'creative'
  | 'relaxation'
  | 'adventure'
  | 'learning'
  | 'fitness'
  | 'social'
  | 'home';

export interface User {
  id: string;
  name: string;
}

export interface SwipeResult {
  activityId: string;
  liked: boolean;
}

export interface Session {
  id: string;
  users: User[];
  relationshipType: RelationshipType;
  swipes: Record<string, SwipeResult[]>; // userId -> swipes
  completed: boolean;
  matches: Activity[];
}

export interface RoomState {
  roomCode: string;
  users: User[];
  relationshipType: RelationshipType;
  currentUserIndex: number;
  activities: Activity[];
  swipes: Record<string, SwipeResult[]>;
  isSwipingComplete: boolean;
}
