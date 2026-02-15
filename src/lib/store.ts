import { create } from "zustand";
import { Incident, InvestigationStep } from "./types";
import { MOCK_INCIDENTS } from "./incidents";

interface AppState {
  incidents: Incident[];
  selectedIncidentId: string | null;
  investigationSteps: InvestigationStep[];
  isInvestigating: boolean;
  selectIncident: (id: string | null) => void;
  setInvestigationSteps: (steps: InvestigationStep[]) => void;
  updateStepStatus: (
    stepId: string,
    status: InvestigationStep["status"],
    detail?: string
  ) => void;
  setIsInvestigating: (v: boolean) => void;
  addIncident: (incident: Incident) => void;
  updateIncident: (id: string, updates: Partial<Incident>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  incidents: MOCK_INCIDENTS,
  selectedIncidentId: null,
  investigationSteps: [],
  isInvestigating: false,
  selectIncident: (id) => set({ selectedIncidentId: id }),
  setInvestigationSteps: (steps) => set({ investigationSteps: steps }),
  updateStepStatus: (stepId, status, detail) =>
    set((state) => ({
      investigationSteps: state.investigationSteps.map((s) =>
        s.id === stepId ? { ...s, status, detail: detail ?? s.detail } : s
      ),
    })),
  setIsInvestigating: (v) => set({ isInvestigating: v }),
  addIncident: (incident) =>
    set((state) => ({ incidents: [incident, ...state.incidents] })),
  updateIncident: (id, updates) =>
    set((state) => ({
      incidents: state.incidents.map((inc) =>
        inc.id === id ? { ...inc, ...updates } : inc
      ),
    })),
}));
