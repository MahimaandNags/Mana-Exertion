export interface Task {
  title: string;
  instruction: string;
}

export interface RecoveryPlan {
  bodyTask: Task;
  mindTask: Task;
  prepTask: Task;
  isFallback?: boolean;
}

export type ScreenState = "AUDIT" | "COUNTDOWN" | "FINISH";

export type CurrentPhase = "BODY" | "MIND" | "PREP";

export type DesignPattern = "EXECUTIVE_DARK" | "VINTAGE_SERENE" | "TECH_BRUTALIST" | "SWISS_CHROME" | "SHINOBI_CLASSIC";
