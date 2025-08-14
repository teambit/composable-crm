/**
 * Represents a sales opportunity in the pipeline
 */
export type OpportunityType = {
  /**
   * Unique identifier for the opportunity
   */
  id: string;
  
  /**
   * Name of the opportunity/deal
   */
  name: string;
  
  /**
   * Name of the company associated with the opportunity
   */
  companyName: string;
  
  /**
   * Brief description of the opportunity
   */
  description: string;
  
  /**
   * Monetary value of the opportunity
   */
  value: number;
  
  /**
   * Current stage ID of the opportunity in the pipeline
   */
  stageId: string;
  
  /**
   * Probability of winning the deal (0-100)
   */
  probability: number;
  
  /**
   * Expected closing date for the opportunity
   */
  closingDate: string;
  
  /**
   * ID of the user who owns/manages this opportunity
   */
  ownerId: string;
};