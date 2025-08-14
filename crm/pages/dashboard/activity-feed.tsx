import React from 'react';
import classNames from 'classnames';
import styles from './activity-feed.module.scss';
import { ActivityItem } from './activity-item.js';
import type { ActivityItemType } from './activity-item-type.js';

export type ActivityFeedProps = {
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
 * Component for displaying a feed of recent CRM activities
 */
export function ActivityFeed({ className, style }: ActivityFeedProps) {
  // Mock data - in a real implementation this would come from an API
  const activities: ActivityItemType[] = [
    {
      id: '1',
      type: 'note',
      user: 'Sarah Johnson',
      avatar: '/avatars/sarah.jpg',
      target: 'Acme Corp',
      time: '10 minutes ago',
      content: 'Added meeting notes from quarterly review',
    },
    {
      id: '2',
      type: 'call',
      user: 'Michael Chen',
      avatar: '/avatars/michael.jpg',
      target: 'TechStart Inc.',
      time: '1 hour ago',
      content: 'Scheduled a follow-up call for next Tuesday',
    },
    {
      id: '3',
      type: 'email',
      user: 'Emily Rodriguez',
      avatar: '/avatars/emily.jpg',
      target: 'Global Solutions Ltd.',
      time: '3 hours ago',
      content: 'Sent proposal for new service package',
    },
    {
      id: '4',
      type: 'task',
      user: 'David Wilson',
      avatar: '/avatars/david.jpg',
      target: 'Metro Financial',
      time: 'Yesterday',
      content: 'Completed contract review task',
    },
    {
      id: '5',
      type: 'deal',
      user: 'Jennifer Lee',
      avatar: '/avatars/jennifer.jpg',
      target: 'Innovate Systems',
      time: 'Yesterday',
      content: 'Closed deal worth $45,000',
    },
    {
      id: '6',
      type: 'note',
      user: 'Robert Taylor',
      avatar: '/avatars/robert.jpg',
      target: 'First National Bank',
      time: '2 days ago',
      content: 'Updated client requirements document',
    },
  ];

  return (
    <div className={classNames(styles.activityFeed, className)} style={style}>
      {activities.map((activity) => (
        <ActivityItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
}
