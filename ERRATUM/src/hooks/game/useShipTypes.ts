import { useState, useEffect, useMemo } from "react";
import { useSession } from "@contexts/ctx";
import { shipTypesService } from "@services/ship-types";
import type { ShipType } from "@api";

export function useShipTypes() {
  const { session } = useSession();
  const [shipTypes, setShipTypes] = useState<ShipType[]>([]);

  useEffect(() => {
    if (!session) return;
    shipTypesService.getAll(session).then((response: any) => {
      const list: ShipType[] = Array.isArray(response)
        ? response
        : (response?.shipTypes ?? []);
      setShipTypes(list);
    });
  }, [session]);

  const shipTypeMap = useMemo(
    () => new Map(shipTypes.map((t) => [t.id, t])),
    [shipTypes]
  );

  return { shipTypes, shipTypeMap };
}
