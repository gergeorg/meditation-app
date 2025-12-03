export interface IMeditation {
  id: number;
  created_at: Date;
  updated_at: Date;
  title: string;
  description: string;
  duration_min: number;
}

export interface IMeditationsResponse {
  data: {
    meditations: IMeditation[];
  };
}
