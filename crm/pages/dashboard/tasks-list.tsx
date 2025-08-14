import React from 'react';
import classNames from 'classnames';
import styles from './tasks-list.module.scss';
import type { TaskItemType } from './task-item-type.js';

export type TasksListProps = {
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
 * Component for displaying a list of pending tasks
 */
export function TasksList({ className, style }: TasksListProps) {
  // Mock data - in a real implementation this would come from an API
  const tasks: TaskItemType[] = [
    {
      id: '1',
      title: 'Follow up with Acme Corp proposal',
      status: 'high',
      dueDate: 'Today',
      completed: false,
    },
    {
      id: '2',
      title: 'Prepare presentation for Q3 review',
      status: 'medium',
      dueDate: 'Tomorrow',
      completed: false,
    },
    {
      id: '3',
      title: 'Review new marketing campaign materials',
      status: 'low',
      dueDate: 'In 3 days',
      completed: false,
    },
    {
      id: '4',
      title: 'Schedule client onboarding session',
      status: 'high',
      dueDate: 'Today',
      completed: true,
    },
    {
      id: '5',
      title: 'Update CRM contact information for leads',
      status: 'medium',
      dueDate: 'Next week',
      completed: false,
    },
  ];

  return (
    <div className={classNames(styles.tasksList, className)} style={style}>
      {tasks.map((task) => (
        <div
          key={task.id}
          className={classNames(styles.taskItem, { [styles.completed]: task.completed })}
        >
          <input type="checkbox" checked={task.completed} readOnly className={styles.taskCheckbox} />
          <span className={styles.taskTitle}>{task.title}</span>
          <span className={classNames(styles.taskStatus, styles[task.status])}>{task.status}</span>
          <span className={styles.taskDueDate}>{task.dueDate}</span>
        </div>
      ))}
    </div>
  );
}