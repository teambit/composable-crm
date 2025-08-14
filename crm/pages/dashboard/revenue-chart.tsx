import React from 'react';
import classNames from 'classnames';
import styles from './revenue-chart.module.scss';

export type RevenueChartProps = {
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
 * Component for displaying revenue trends chart
 * This is a placeholder component - in a real implementation
 * this would use a charting library like Chart.js, Recharts, etc.
 */
export function RevenueChart({ className, style }: RevenueChartProps) {
  return (
    <div className={classNames(styles.chartContainer, className)} style={style}>
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={classNames(styles.legendColor, styles.thisYear)} />
          <span>This Year</span>
        </div>
        <div className={styles.legendItem}>
          <div className={classNames(styles.legendColor, styles.lastYear)} />
          <span>Last Year</span>
        </div>
      </div>
      
      <div className={styles.chart}>
        <div className={styles.yAxis}>
          <div className={styles.yLabel}>$300K</div>
          <div className={styles.yLabel}>$200K</div>
          <div className={styles.yLabel}>$100K</div>
          <div className={styles.yLabel}>$0</div>
        </div>
        
        <div className={styles.chartContent}>
          <div className={styles.gridLines}>
            <div className={styles.gridLine} />
            <div className={styles.gridLine} />
            <div className={styles.gridLine} />
            <div className={styles.gridLine} />
          </div>
          
          <div className={styles.bars}>
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => (
              <div key={month} className={styles.monthGroup}>
                <div 
                  className={classNames(styles.bar, styles.thisYear)} 
                  style={{ height: `${40 + Math.random() * 60}%` }}
                />
                <div 
                  className={classNames(styles.bar, styles.lastYear)} 
                  style={{ height: `${30 + Math.random() * 60}%` }}
                />
                <div className={styles.xLabel}>{month}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}