export type TaskItemType = {
  /**
   * Unique identifier for the task
   */
  id: string;
  /**
   * Title of the task
   */
  title: string;
  /**
   * Priority status of the task
   */
  status: 'high' | 'medium' | 'low';
  /**
   * Due date of the task
   */
  dueDate: string;
  /**
   * Whether the task is completed
   */
  completed: boolean;
};