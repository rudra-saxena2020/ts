
export interface Submission {
  id: string;
  title: string;
  description: string;
  file?: {
    name: string;
    type: string;
    url: string;
  };
  submittedAt: Date;
}