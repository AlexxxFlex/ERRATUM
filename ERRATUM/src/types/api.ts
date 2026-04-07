// Authentication

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthTokens {
  access_token: string;
  access_expires_at: string;
  refresh_token: string;
  refresh_expires_at: string;
}

export interface RefreshResponse {
  access_token: string;
  access_expires_at: string;
}

// Profile

export interface Profile {
  id: number;
  name: string;
  email: string;
}

export interface UpdateProfileRequest {
  name: string;
  email: string;
  password?: string;
  password_confirmation?: string;
}

// Game Sessions

export interface Player {
  id: number;
  name: string;
}

export type SessionState = "waiting" | "running" | "finished";

export interface GameSession {
  id: number;
  name: string;
  state: SessionState;
  invite_code: string;
  creator: Player;
  started_at: string | null;
  ended_at: string | null;
  players: Player[];
}

export interface CreateSessionRequest {
  name: string;
}

export interface JoinSessionRequest {
  invite_code: string;
}

export interface KickBanRequest {
  player_id: number;
}

// Game Map

export interface MapNode {
  x: number;
  y: number;
}

export interface GameMap {
  id: number;
  width: number;
  height: number;
  resource_nodes: MapNode[];
}

// Game State

export interface Ship {
  id: number;
  game_session_id: number;
  owner_id: number;
  ship_type_id: number;
  health: number;
  x: number;
  y: number;
  created_at: string;
  updated_at: string;
  type: ShipType;
  owner: Player;
}

export interface PlayerStats {
  player: Player;
  [key: string]: unknown;
}

export interface GameState {
  round: number;
  resources: { ore: number };
  stats: PlayerStats;
  ships: Ship[];
  round_actions_submitted: boolean;
  status: "running" | "finished";
}

// Ship Types

export interface ShipType {
  id: number;
  name: "fighter" | "miner";
  damage?: number;
  attack_range?: number;
  gathering_rate?: number;
  base_health: number;
  speed: number;
  cost: number;
}

// Round Actions

export type ActionType = "move" | "attack" | "purchase";

export interface GameAction {
  type: ActionType;
  ship_id?: number;
  ship_type_id?: number;
  target_x: number;
  target_y: number;
}

export interface SubmitActionsRequest {
  actions: GameAction[];
}

export interface ActionError {
  index: number;
  type: string;
  message: string;
  code: string;
}

export interface SubmitActionsResponse {
  validated: boolean;
  errors: ActionError[];
}

// Session Stats & History

export interface SessionStats {
  rounds: number;
  players: PlayerStats[];
  winner: Player | null;
}

export interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface HistoryResponse {
  gameSessions: GameSession[];
  pagination: Pagination;
}

// API Error

export interface ApiError {
  statusCode: number;
  message: string;
  errors?: Record<string, string[]>;
}
