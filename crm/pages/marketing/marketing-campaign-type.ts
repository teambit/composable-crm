export type MarketingCampaignStatus = 'Active' | 'Draft' | 'Completed' | 'Scheduled';

export type MarketingCampaignType = {
  /**
   * Unique identifier for the campaign
   */
  id: string;
  
  /**
   * Campaign name
   */
  name: string;
  
  /**
   * Campaign status
   */
  status: MarketingCampaignStatus;
  
  /**
   * Number of emails sent in this campaign
   */
  emailsSent: number;
  
  /**
   * Open rate percentage (0-100)
   */
  openRate: number;
  
  /**
   * Click-through rate percentage (0-100)
   */
  clickRate: number;
  
  /**
   * Conversion rate percentage (0-100)
   */
  conversionRate: number;
  
  /**
   * Date when the campaign was created
   */
  createdAt: string;
  
  /**
   * Date when the campaign was last sent or scheduled to send
   */
  sentAt?: string;
};