
import type { User, Contact } from './types';
import { UserRole, UserStatus, ContactStage } from './types';

export const mockUsers: User[] = [
  { id: 1, name: 'Admin User', email: 'admin@geminicrm.com', role: UserRole.Admin, status: UserStatus.Active, avatar: 'https://picsum.photos/seed/1/200' },
  { id: 2, name: 'Sales Rep', email: 'user@geminicrm.com', role: UserRole.User, status: UserStatus.Active, avatar: 'https://picsum.photos/seed/2/200' },
  { id: 3, name: 'Pending User', email: 'pending@geminicrm.com', role: UserRole.User, status: UserStatus.Pending, avatar: 'https://picsum.photos/seed/3/200' },
  { id: 4, name: 'Jane Doe', email: 'jane.doe@geminicrm.com', role: UserRole.User, status: UserStatus.Active, avatar: 'https://picsum.photos/seed/4/200' },
  { id: 5, name: 'John Smith', email: 'john.smith@geminicrm.com', role: UserRole.User, status: UserStatus.Inactive, avatar: 'https://picsum.photos/seed/5/200' },
];

export const mockContacts: Contact[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@innovate.co', company: 'Innovate Inc.', stage: ContactStage.Won, value: 50000, assignedTo: 'Sales Rep', lastContacted: '2024-07-10' },
  { id: 2, name: 'Bob Williams', email: 'bob@techsolutions.com', company: 'Tech Solutions', stage: ContactStage.Proposal, value: 75000, assignedTo: 'Admin User', lastContacted: '2024-07-20' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@webwizards.dev', company: 'Web Wizards', stage: ContactStage.Qualified, value: 25000, assignedTo: 'Sales Rep', lastContacted: '2024-07-18' },
  { id: 4, name: 'Diana Prince', email: 'diana@cloudcorp.io', company: 'Cloud Corp', stage: ContactStage.Lost, value: 40000, assignedTo: 'Sales Rep', lastContacted: '2024-06-30' },
  { id: 5, name: 'Ethan Hunt', email: 'ethan@datadyne.net', company: 'DataDyne', stage: ContactStage.Contacted, value: 100000, assignedTo: 'Admin User', lastContacted: '2024-07-21' },
  { id: 6, name: 'Fiona Glenanne', email: 'fiona@synergysys.com', company: 'Synergy Systems', stage: ContactStage.Lead, value: 15000, assignedTo: 'Sales Rep', lastContacted: '2024-07-22' },
  { id: 7, name: 'George Costanza', email: 'george@vandelay.com', company: 'Vandelay Industries', stage: ContactStage.Won, value: 80000, assignedTo: 'Admin User', lastContacted: '2024-07-05' },
  { id: 8, name: 'Hannah Abbott', email: 'hannah@magicmakers.co', company: 'Magic Makers', stage: ContactStage.Qualified, value: 60000, assignedTo: 'Sales Rep', lastContacted: '2024-07-19' },
];
