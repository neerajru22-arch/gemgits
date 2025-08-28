
export enum UserRole {
  Admin = 'admin',
  User = 'user',
}

export enum UserStatus {
  Active = 'active',
  Pending = 'pending',
  Inactive = 'inactive',
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string;
}

export enum ContactStage {
    Lead = 'Lead',
    Contacted = 'Contacted',
    Qualified = 'Qualified',
    Proposal = 'Proposal Sent',
    Won = 'Won',
    Lost = 'Lost'
}

export interface Contact {
    id: number;
    name: string;
    email: string;
    company: string;
    stage: ContactStage;
    value: number;
    assignedTo: string;
    lastContacted: string;
}
