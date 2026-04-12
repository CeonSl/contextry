export type HealthResponse = {
  status: string;
  services: Record<string, string>;
  timestamp: string;
};
export interface Props {
  initialData?: any;
}
