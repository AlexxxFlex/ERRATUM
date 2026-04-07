import { apiClient } from "./api-client";
import type { Profile, UpdateProfileRequest } from "@api";

export const profileService = {
  get: (token: string) => apiClient.get<Profile>("/profile", token),

  update: (data: UpdateProfileRequest, token: string) =>
    apiClient.put<Profile>("/profile", data, token),
};
