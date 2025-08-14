import { ReactNode } from 'react';

export type MetricCardType = {
  /**
   * Title of the metric
   */
  title: string;
  
  /**
   * Value to display
   */
  value: string | number;
  
  /**
   * Optional icon to display
   */
  icon?: ReactNode;
  
  /**
   * Optional percentage change
   */
  change?: number;
  
  /**
   * Optional description or context
   */
  description?: string;
  
  /**
   * Whether the change is positive (true) or negative (false)
   */
  isPositive?: boolean;
};