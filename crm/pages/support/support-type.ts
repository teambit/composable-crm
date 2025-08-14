export type SupportTicketPriority = 'low' | 'medium' | 'high' | 'critical';

export type SupportTicketStatus = 'new' | 'in-progress' | 'waiting' | 'resolved' | 'closed';

export type SupportTicket = {
  id: string;
  title: string;
  description: string;
  customerName: string;
  customerEmail: string;
  created: string;
  updated: string;
  status: SupportTicketStatus;
  priority: SupportTicketPriority;
  assignedTo?: string;
  category: string;
};

export type SupportCategory = {
  id: string;
  name: string;
  description: string;
};