export type Lead = {
  /**
   * Unique identifier for the lead
   */
  id: string;
  
  /**
   * Full name of the lead
   */
  name: string;
  
  /**
   * Email address of the lead
   */
  email: string;
  
  /**
   * Company name where the lead works
   */
  company: string;
  
  /**
   * Current position/title of the lead
   */
  position?: string;
  
  /**
   * Lead's phone number
   */
  phone?: string;
  
  /**
   * Current status of the lead in the sales pipeline
   */
  status: LeadStatus;
  
  /**
   * Date when the lead was created
   */
  createdAt: string;
  
  /**
   * Last time the lead was contacted
   */
  lastContactedAt?: string;
  
  /**
   * Estimated deal value
   */
  dealValue?: number;
  
  /**
   * Avatar image URL of the lead
   */
  avatarUrl?: string;
  
  /**
   * Lead source (where this lead came from)
   */
  source?: string;
  
  /**
   * Additional notes about the lead
   */
  notes?: string;
  
  /**
   * Tags associated with the lead
   */
  tags?: string[];
};

/**
 * Possible status values for a lead in the sales pipeline
 */
export type LeadStatus = 
  | 'new' 
  | 'contacted' 
  | 'qualified' 
  | 'proposal' 
  | 'negotiation' 
  | 'closed-won' 
  | 'closed-lost';

/**
 * Maps lead status to appropriate badge color
 */
export const leadStatusColorMap: Record<LeadStatus, {
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral'
  label: string;
}> = {
  'new': { color: 'info', label: 'New' },
  'contacted': { color: 'secondary', label: 'Contacted' },
  'qualified': { color: 'primary', label: 'Qualified' },
  'proposal': { color: 'warning', label: 'Proposal' },
  'negotiation': { color: 'warning', label: 'Negotiation' },
  'closed-won': { color: 'success', label: 'Closed (Won)' },
  'closed-lost': { color: 'error', label: 'Closed (Lost)' }
};