/**
 * Type representing a contact that can be managed in the CRM system
 */
export type ContactType = {
  /**
   * Unique identifier for the contact
   */
  id: string;
  
  /**
   * Full name of the contact
   */
  name: string;
  
  /**
   * Email address of the contact
   */
  email?: string;
  
  /**
   * Phone number of the contact
   */
  phone?: string;
  
  /**
   * Company or organization the contact belongs to
   */
  company?: string;
  
  /**
   * Position or title of the contact
   */
  position?: string;
  
  /**
   * Optional tags or categories for the contact
   */
  tags?: string[];
  
  /**
   * URL to the contact's avatar image
   */
  avatar?: string;
  
  /**
   * Last contact date (ISO string)
   */
  lastContacted?: string;
  
  /**
   * Contact status (e.g., 'active', 'inactive', 'lead')
   */
  status?: string;
};