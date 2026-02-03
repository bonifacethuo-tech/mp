
export interface ProposalData {
  id: string;
  question: string;
  createdAt: number;
}

export interface LinkStatus {
  clickCount: number;
  isExpired: boolean;
}
