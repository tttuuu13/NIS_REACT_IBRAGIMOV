export interface Pet {
  id: number;
  name: string;
  species: string;
  mood: 'happy' | 'neutral' | 'sad';
  energy: number;
  level: number;
  avatar: string;
}

export type PetAction =
  | { type: 'FEED' }
  | { type: 'LEVEL_UP' }
  | { type: 'PET' }
  | { type: 'RESET'; payload: Pet }
  | { type: 'DECREASE_ENERGY' }
  | { type: 'SET_MOOD'; payload: 'happy' | 'neutral' | 'sad' };