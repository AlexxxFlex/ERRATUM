import { useState, useEffect, useCallback } from "react";
import { profileService } from "@services/profile";
import { useSession } from "@ctx";
import type { Profile } from "@api";

export function useProfile() {
  const { session } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    if (!session) return;
    setIsLoading(true);
    try {
      const data = await profileService.get(session);
      setProfile(data);
    } catch {
      // Silently fail — caller can show error if needed
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return { profile, isLoading, refetch: fetchProfile };
}
