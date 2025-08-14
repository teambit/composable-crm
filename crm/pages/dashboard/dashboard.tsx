import React from 'react';
import { PageLayout } from '@my-crm/design.layouts.page-layout';
import { Heading } from '@my-crm/design.typography.heading';
import classNames from 'classnames';
import type { PageLayoutType } from '@my-crm/design.layouts.page-layout';
import styles from './dashboard.module.scss';
import { DashboardMetric } from './dashboard-metric.js';
import { ActivityFeed } from './activity-feed.js';
import { RevenueChart } from './revenue-chart.js';
import { SalesPipeline } from './sales-pipeline.js';
import { TasksList } from './tasks-list.js';
// import { UpcomingMeetings } from './upcoming-meetings.js'; // Removed due to missing file
// import { LeadsBySource } from './leads-by-source.js';     // Removed due to missing file

/**
 * Props for the Dashboard component
 */
export type DashboardProps = {
  /**
   * Custom class name for the component
   */
  className?: string;
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
};

/**
 * Dashboard component for the CRM application
 * Displays key metrics, charts, and summaries of CRM data
 */
export function Dashboard({ className, style }: DashboardProps) {
  const dashboardPageConfig: PageLayoutType = {
    title: 'Dashboard | MyCRM',
    description: 'View your CRM performance metrics, upcoming tasks, and business analytics',
    breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Dashboard' }],
  };

  return (
    <PageLayout page={dashboardPageConfig} className={classNames(styles.dashboard, className)} style={style}>
      <div className={styles.content}>
        <header className={styles.header}>
          <Heading level={2} variant="default">Dashboard</Heading>
          <p className={styles.lastUpdated}>Last updated: {new Date().toLocaleDateString()}</p>
        </header>

        <section className={styles.metricsSection}>
          <div className={styles.metricsGrid}>
            <DashboardMetric 
              title="Total Leads" 
              value="342" 
              change="+12%" 
              period="vs last month" 
              trend="up"
              className={styles.metricCard}
            />
            <DashboardMetric 
              title="Conversion Rate" 
              value="24.8%" 
              change="+3.2%" 
              period="vs last month" 
              trend="up"
              className={styles.metricCard} 
            />
            <DashboardMetric 
              title="Total Customers" 
              value="1,842" 
              change="+85" 
              period="this quarter" 
              trend="up"
              className={styles.metricCard} 
            />
            <DashboardMetric 
              title="Revenue" 
              value="$284,546" 
              change="-2.4%" 
              period="vs last month" 
              trend="down"
              className={styles.metricCard} 
            />
          </div>
        </section>

        <div className={styles.chartSection}>
          <div className={styles.mainCharts}>
            <div className={styles.chartCard}>
              <Heading level={3} visualLevel={4} className={styles.cardTitle}>Revenue Trends</Heading>
              <RevenueChart className={styles.chart} />
            </div>
            <div className={styles.chartCard}>
              <Heading level={3} visualLevel={4} className={styles.cardTitle}>Sales Pipeline</Heading>
              <SalesPipeline className={styles.chart} />
            </div>
          </div>
        </div>

        <div className={styles.lowerSection}>
          <div className={styles.tasksSection}>
            <div className={styles.sectionCard}>
              <Heading level={3} visualLevel={4} className={styles.cardTitle}>Tasks</Heading>
              <TasksList className={styles.tasksList} />
            </div>
          </div>

          <div className={styles.meetingsSection}>
            <div className={styles.sectionCard}>
              <Heading level={3} visualLevel={4} className={styles.cardTitle}>Upcoming Meetings</Heading>
              {/* <UpcomingMeetings className={styles.meetingsList} /> */}
              {/* Placeholder or message for missing component */}
              <div>{/* Upcoming meetings component removed due to missing file */}</div>
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.sectionCard}>
            <Heading level={3} visualLevel={4} className={styles.cardTitle}>Recent Activity</Heading>
            <ActivityFeed className={styles.activityFeed} />
          </div>
          <div className={styles.sectionCard}>
            <Heading level={3} visualLevel={4} className={styles.cardTitle}>Leads by Source</Heading>
            {/* <LeadsBySource className={styles.leadsChart} /> */}
            {/* Placeholder or message for missing component */}
            <div>{/* Leads by source component removed due to missing file */}</div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}