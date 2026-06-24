export interface IBetItem {
  id: string;
  category: string;
  status: string;
  total_bet: number;
  bettors: number;
  created_at: string;
  closed_at: string;
  resolved_in: string;
  team_1: string;
  team_1_flag: string;
  team_2: string;
  team_2_flag: string;
}
interface IEventParticipant {
  id: string;
  avatar: string;
  name: string;
  price?: number;
  votes?: number;
}
export interface IEventItem {
  id: string;
  type: string;
  title: string;
  price: number;
  betters: number;
  date: string;
  duration: string;
  vote_progress: number;
  vote_total: number;
  winner: IEventParticipant;
  participants: IEventParticipant[];
}
export interface ISelectItem {
  id: string;
  value: string;
  [key: string]: any;
}
