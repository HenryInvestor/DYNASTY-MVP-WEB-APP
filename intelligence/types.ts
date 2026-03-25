export type Gender = "male" | "female";

export type ScanInput = {
  fullName: string;
  birthDate: string; // ISO date YYYY-MM-DD
  birthTime: string; // HH:mm
  gender: Gender;
  birthLocation: string;
};

export type FreeReport7Sections = {
  traderArchetype: string;
  radar: {
    // 12 dimensions (values normalized 0..1)
    dimensions: string[];
    values: number[];
  };
  decisionStyleSnapshot: string;
  riskBehaviorPattern: string;
  timingSensitivitySnapshot: string;
  strategyCompatibilityHint: string;
  cognitiveEdgeSummary: string;
};

export type FullReport22Sections = Record<string, unknown>;

export type ScanOutput = {
  reportLevel: "free" | "full";
  traderIdentity: {
    profileName: string;
  };
  freeReport?: FreeReport7Sections;
  fullReport?: FullReport22Sections;
  confidenceScore: number;
  dataSources: string[];
};

