import type { Translations } from "./i18n";

export type HealthResponse = {
  status: string;
  services: Record<string, string>;
  timestamp: string;
};

export interface Props {
  initialData?: HealthResponse;
  t?: Translations["health"];
}
