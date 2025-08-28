export interface Character {
  name: string;
  dateOfBirth: string;
  house?: string;
}

export interface PieData {
  type: string;
  value: number;
  characters: { name: string; dateOfBirth: string }[];
}