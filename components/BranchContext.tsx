"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { mapMarkers } from "@/data/mapMarkers";

interface BranchContextValue {
  selectedBranchId: string;
  setSelectedBranchId: (id: string) => void;
}

const BranchContext = createContext<BranchContextValue>({
  selectedBranchId: mapMarkers[0].id,
  setSelectedBranchId: () => {},
});

export function BranchProvider({ children }: { children: ReactNode }) {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    mapMarkers[0].id
  );

  return (
    <BranchContext.Provider value={{ selectedBranchId, setSelectedBranchId }}>
      {children}
    </BranchContext.Provider>
  );
}

export function useBranch() {
  return useContext(BranchContext);
}
