import React from 'react';
import classNames from 'classnames';
import styles from './activity-item.module.scss';
import type { ActivityItemType } from './activity-item-type.js';

export type ActivityItemProps = {
  /**
   * Activity data to display
   */
  activity: ActivityItemType;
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
 * Component for displaying a single activity item in the feed
 */
export function ActivityItem({ activity, className, style }: ActivityItemProps) {
  const getActivityIcon = (type: ActivityItemType['type']) => {
    switch (type) {
      case 'note': return '📝';
      case 'call': return '📞';
      case 'email': return '✉️';
      case 'task': return '✓';
      case 'deal': return '💰';
      case 'meeting': return '👥';
      default: return '•';
    }
  };

  return (
    <div className={classNames(styles.activityItem, className)} style={style}>
      <div className={styles.icon}>
        <span className={classNames(styles.iconBadge, styles[activity.type])}>
          {getActivityIcon(activity.type)}
        </span>
      </div>
      <div className={styles.avatar}>
        <img src={activity.avatar} alt={activity.user} className={styles.avatarImg} />
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.user}>{activity.user}</span>
          <span className={styles.target}> - {activity.target}</span>
        </div>
        <div className={styles.message}>{activity.content}</div>
        <div className={styles.time}>{activity.time}</div>
      </div>
    </div>
  );
}
