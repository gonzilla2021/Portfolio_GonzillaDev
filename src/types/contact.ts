export interface ContactFields {
  name: string;
  email: string;
  message: string;
}

export type SubmissionStatus =
  | "idle"
  | "sending"
  | "success"
  | "error";