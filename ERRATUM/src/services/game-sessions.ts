import { apiClient } from "./api-client";
import type {
  GameSession,
  CreateSessionRequest,
  JoinSessionRequest,
  KickBanRequest,
  GameState,
  GameMap,
  SubmitActionsRequest,
  SubmitActionsResponse,
  SessionStats,
  HistoryResponse,
} from "@api";

export const gameSessionsService = {
  create: (data: CreateSessionRequest, token: string) =>
    apiClient.post<GameSession>("/game-sessions", data, token),

  get: (id: number, token: string) =>
    apiClient.get<GameSession>(`/game-sessions/${id}`, token),

  delete: (id: number, token: string) =>
    apiClient.delete<void>(`/game-sessions/${id}`, token),

  join: (data: JoinSessionRequest, token: string) =>
    apiClient.post<GameSession>("/game-sessions/join", data, token),

  leave: (id: number, token: string) =>
    apiClient.post<void>(`/game-sessions/${id}/leave`, undefined, token),

  start: (id: number, token: string) =>
    apiClient.post<void>(`/game-sessions/${id}/start`, undefined, token),

  kick: (id: number, data: KickBanRequest, token: string) =>
    apiClient.post<void>(`/game-sessions/${id}/kick`, data, token),

  ban: (id: number, data: KickBanRequest, token: string) =>
    apiClient.post<void>(`/game-sessions/${id}/ban`, data, token),

  getState: (id: number, token: string) =>
    apiClient.get<GameState>(`/game-sessions/${id}/state`, token),

  getStats: (id: number, token: string) =>
    apiClient.get<SessionStats>(`/game-sessions/${id}/stats`, token),

  getMap: (id: number, token: string) =>
    apiClient.get<GameMap>(`/game-sessions/${id}/map`, token),

  submitActions: (id: number, data: SubmitActionsRequest, token: string) =>
    apiClient.post<SubmitActionsResponse>(
      `/game-sessions/${id}/round-actions`,
      data,
      token,
    ),

  getHistory: (token: string) =>
    apiClient.get<HistoryResponse>("/game-sessions/history", token),
};
