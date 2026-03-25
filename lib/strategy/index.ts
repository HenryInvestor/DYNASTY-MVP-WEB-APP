import { BerndSkorupinskiStrategy } from "./bernd-skorupinski";

export const strategyLibrary = [
  new BerndSkorupinskiStrategy().getDefinition()
];

export type { StrategyDefinition } from "./base-strategy";

