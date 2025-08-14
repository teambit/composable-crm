export type ActivityType = 'note' | 'call' | 'email' | 'task' | 'deal' | 'meeting';

export type ActivityItemType = {
  /**
   * Unique identifier for the activity
   */
  id: string;
  /**
   * Type of activity
   */
  type: ActivityType;
  /**
   * User who performed the activity
   */
  user: string;
  /**
   * URL to the user's avatar image
   */
  avatar: string;
  /**
   * Target of the activity (company, contact, etc.)
   */
  target: string;
  /**
   * When the activity occurred
   */
  time: string;
  /**
   * Details about the activity
   */
  content: string;
};
