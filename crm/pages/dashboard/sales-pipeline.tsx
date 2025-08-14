import React from 'react';
import classNames from 'classnames';
import styles from './sales-pipeline.module.scss';

export type SalesPipelineProps = {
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
 * Component for displaying the sales pipeline funnel chart
 * This is a placeholder component - in a real implementation
 * this would use a charting library like Chart.js, Recharts, etc.
 */
export function SalesPipeline({ className, style }: SalesPipelineProps) {
  const stages = [
    { name: 'Leads', count: 245, value: '$1,225,000', color: 'var(--colors-primary-default)' },
    { name: 'Qualified', count: 184, value: '$920,000', color: 'var(--colors-actions-create)' },
    { name: 'Proposal', count: 125, value: '$625,000', color: 'var(--colors-status-info-default)' },
    { name: 'Negotiation', count: 63, value: '$315,000', color: 'var(--colors-status-warning-default)' },
    { name: 'Closed', count: 42, value: '$210,000', color: 'var(--colors-status-positive-default)' },
  ];

  return (
    <div className={classNames(styles.pipelineContainer, className)} style={style}>
      <div className={styles.funnel}>
        {stages.map((stage, index) => (
          <div 
            key={stage.name} 
            className={styles.funnelStage} 
            style={{ 
              width: `${100 - (index * 10)}%`,
              backgroundColor: stage.color
            }}
          >
            <div className={styles.stageLabel}>
              <div className={styles.stageName}>{stage.name}</div>
              <div className={styles.stageCount}>{stage.count}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.stageDetails}>
        {stages.map((stage) => (
          <div key={stage.name} className={styles.stageDetail}>
            <div className={styles.stageColorIndicator} style={{ backgroundColor: stage.color }} />
            <div className={styles.stageInfo}>
              <div className={styles.stageName}>{stage.name}</div>
              <div className={styles.stageValue}>{stage.value}</div>
            </div>
            <div className={styles.stageCount}>{stage.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
