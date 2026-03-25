export type MarketConditionKey =
  | "trend_clear"
  | "range_unclear"
  | "volatility_spike"
  | "breakout_active"
  | "chop_sideways";

export type StrategyRiskLogic = {
  risk_orientation: "conservative" | "balanced" | "adaptive";
  risk_controls: string[];
};

export type StrategyLogicStructure = {
  rules: string[];
  intent: string;
};

export type StrategyCompatibilityNotes = {
  behavior_signals: string[];
  stress_response_notes: string[];
};

export type StrategyDefinition = {
  key: string;
  name: string;
  description: string;
  marketPhilosophy: string[];
  entryLogic: StrategyLogicStructure;
  exitLogic: StrategyLogicStructure;
  riskLogic: StrategyRiskLogic;
  marketConditionMapping: Record<MarketConditionKey, string>;
  timeAlignmentLogic: string[];
  behaviorCompatibilityNotes: StrategyCompatibilityNotes;
};

export abstract class BaseStrategy {
  abstract getDefinition(): StrategyDefinition;
}

