import React from 'react';
import classNames from 'classnames';
import styles from './dashboard-metric.module.scss';

export type TrendDirection = 'up' | 'down' | 'neutral';

export type DashboardMetricProps = {
  /**
   * Title of the metric
   */
  title: string;
  /**
   * Value to display for the metric
   */
  value: string;
  /**
   * Change amount (with % or raw number)
   */
  change?: string;
  /**
   * Time period for the change
   */
  period?: string;
  /**
   * Direction of the trend
   */
  trend?: TrendDirection;
  /**
   * Custom class name
   */
  className?: string;
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
};

/**
 * Component for displaying individual dashboard metrics
 */
export function DashboardMetric({
  title,
  value,
  change,
  period,
  trend = 'neutral',
  className,
  style,
}: DashboardMetricProps) {
  return (
    <div className={classNames(styles.metricCard, className)} style={style}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.value}>{value}</div>
      {change && (
        <div className={classNames(styles.change, styles[trend])}>
          {trend === 'up' && <span className={styles.trendIcon}>↑</span>}
          {trend === 'down' && <span className={styles.trendIcon}>↓</span>}
          {change} {period && <span className={styles.period}>{period}</span>}
        </div>
      )}
    </div>
  );
}
