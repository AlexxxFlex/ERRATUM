import { apiClient } from "./api-client";
import type { ShipType } from "@api";

export const shipTypesService = {
  getAll: (token: string) =>
    apiClient.get<{ shipTypes: ShipType[] }>("/ships/types", token),
};


