import React, { useState } from 'react';
import { PageLayout } from '@my-crm/design.layouts.page-layout';
import { Heading } from '@my-crm/design.typography.heading';
import type { PageLayoutType } from '@my-crm/design.layouts.page-layout';
import type { MarketingCampaignType } from './marketing-campaign-type.js';
import type { MetricCardType } from './metric-card-type.js';
import classNames from 'classnames';
import styles from './marketing.module.scss';

export type MarketingProps = {
  /**
   * List of marketing campaigns
   */
  campaigns?: MarketingCampaignType[];
  
  /**
   * Current active tab
   */
  activeTab?: string;
  
  /**
   * Optional class name for custom styling
   */
  className?: string;
  
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

const DEFAULT_CAMPAIGNS: MarketingCampaignType[] = [
  {
    id: '1',
    name: 'Spring Sale Newsletter',
    status: 'Active',
    emailsSent: 12500,
    openRate: 32.5,
    clickRate: 18.7,
    conversionRate: 4.2,
    createdAt: '2023-03-15T08:00:00Z',
    sentAt: '2023-03-17T10:30:00Z'
  },
  {
    id: '2',
    name: 'Product Launch Announcement',
    status: 'Completed',
    emailsSent: 8750,
    openRate: 45.2,
    clickRate: 24.6,
    conversionRate: 7.8,
    createdAt: '2023-02-20T09:30:00Z',
    sentAt: '2023-02-27T14:00:00Z'
  },
  {
    id: '3',
    name: 'Customer Feedback Survey',
    status: 'Draft',
    emailsSent: 0,
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    createdAt: '2023-04-02T11:15:00Z'
  },
  {
    id: '4',
    name: 'Weekly Newsletter',
    status: 'Scheduled',
    emailsSent: 0,
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    createdAt: '2023-04-05T09:00:00Z'
  }
];

const DEFAULT_METRICS: MetricCardType[] = [
  {
    title: 'Total Subscribers',
    value: '24,850',
    change: 12.5,
    isPositive: true,
    description: 'Active email subscribers'
  },
  {
    title: 'Avg. Open Rate',
    value: '38.2%',
    change: 4.7,
    isPositive: true,
    description: 'Last 30 days'
  },
  {
    title: 'Avg. Click Rate',
    value: '21.6%',
    change: -2.3,
    isPositive: false,
    description: 'Last 30 days'
  },
  {
    title: 'Conversion Rate',
    value: '5.8%',
    change: 1.2,
    isPositive: true,
    description: 'From email to purchase'
  }
];

export function Marketing({
  campaigns = DEFAULT_CAMPAIGNS,
  activeTab = 'dashboard',
  className,
  style
}: MarketingProps) {
  const [activeSection, setActiveSectionState] = useState(activeTab);

  // Though setActiveSectionState is not used in this snippet, 
  // it's conventional to keep it if the component might be extended
  // or if PageLayout could potentially call back to change the section.
  // For now, activeSection is used to determine the initial section order.

  function renderDashboard() {
    return (
      <div className={styles.dashboardSection}>
        <div className={styles.sectionHeader}>
          <Heading level={2}>Marketing Dashboard</Heading>
          <p className={styles.sectionDescription}>
            Overview of your marketing performance and campaign metrics
          </p>
        </div>
        
        <div className={styles.metricsGrid}>
          {DEFAULT_METRICS.map((metric) => (
            <div key={metric.title} className={styles.metricCard}>
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>{metric.title}</span>
                {metric.change !== undefined && (
                  <span className={classNames(styles.metricChange, {
                    [styles.positive]: metric.isPositive,
                    [styles.negative]: !metric.isPositive
                  })}>
                    {metric.isPositive ? '↑' : '↓'} {Math.abs(metric.change)}%
                  </span>
                )}
              </div>
              <div className={styles.metricValue}>{metric.value}</div>
              {metric.description && (
                <div className={styles.metricDescription}>{metric.description}</div>
              )}
            </div>
          ))}
        </div>
        
        <div className={styles.recentCampaigns}>
          <div className={styles.sectionSubheader}>
            <Heading level={3}>Recent Campaigns</Heading>
            <button className={styles.viewAllButton}>View All</button>
          </div>
          
          <div className={styles.campaignsList}>
            {campaigns.slice(0, 3).map((campaign) => (
              <div key={campaign.id} className={styles.campaignCard}>
                <div className={styles.campaignInfo}>
                  <h4 className={styles.campaignName}>{campaign.name}</h4>
                  <span className={classNames(styles.campaignStatus, styles[campaign.status.toLowerCase()])}>
                    {campaign.status}
                  </span>
                </div>
                <div className={styles.campaignMetrics}>
                  <div className={styles.campaignMetric}>
                    <span className={styles.metricLabel}>Sent</span>
                    <span className={styles.metricNumber}>{campaign.emailsSent.toLocaleString()}</span>
                  </div>
                  <div className={styles.campaignMetric}>
                    <span className={styles.metricLabel}>Open Rate</span>
                    <span className={styles.metricNumber}>{campaign.openRate}%</span>
                  </div>
                  <div className={styles.campaignMetric}>
                    <span className={styles.metricLabel}>Click Rate</span>
                    <span className={styles.metricNumber}>{campaign.clickRate}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className={styles.quickActions}>
          <Heading level={3}>Quick Actions</Heading>
          <div className={styles.actionButtons}>
            <button className={classNames(styles.actionButton, styles.primary)}>
              Create Campaign
            </button>
            <button className={styles.actionButton}>
              Import Contacts
            </button>
            <button className={styles.actionButton}>
              Schedule Email
            </button>
            <button className={styles.actionButton}>
              View Reports
            </button>
          </div>
        </div>
      </div>
    );
  }

  function renderCampaigns() {
    return (
      <div className={styles.campaignsSection}>
        <div className={styles.sectionHeader}>
          <Heading level={2}>Email Campaigns</Heading>
          <button className={classNames(styles.actionButton, styles.primary)}>
            Create New Campaign
          </button>
        </div>
        
        <div className={styles.campaignsFilter}>
          <div className={styles.filterOptions}>
            <button className={classNames(styles.filterButton, styles.active)}>All</button>
            <button className={styles.filterButton}>Active</button>
            <button className={styles.filterButton}>Draft</button>
            <button className={styles.filterButton}>Completed</button>
            <button className={styles.filterButton}>Scheduled</button>
          </div>
          <div className={styles.searchWrapper}>
            <input 
              type="text" 
              placeholder="Search campaigns..." 
              className={styles.searchInput} 
            />
          </div>
        </div>
        
        <div className={styles.campaignsTable}>
          <div className={styles.tableHeader}>
            <div className={styles.tableHeaderCell}>Campaign Name</div>
            <div className={styles.tableHeaderCell}>Status</div>
            <div className={styles.tableHeaderCell}>Sent</div>
            <div className={styles.tableHeaderCell}>Open Rate</div>
            <div className={styles.tableHeaderCell}>Click Rate</div>
            <div className={styles.tableHeaderCell}>Conversion</div>
            <div className={styles.tableHeaderCell}>Created</div>
            <div className={styles.tableHeaderCell}>Actions</div>
          </div>
          
          {campaigns.length > 0 ? campaigns.map((campaign) => (
            <div key={campaign.id} className={styles.tableRow}>
              <div className={styles.tableCell}>{campaign.name}</div>
              <div className={styles.tableCell}>
                <span className={classNames(styles.statusBadge, styles[campaign.status.toLowerCase()])}>
                  {campaign.status}
                </span>
              </div>
              <div className={styles.tableCell}>{campaign.emailsSent.toLocaleString()}</div>
              <div className={styles.tableCell}>{campaign.openRate}%</div>
              <div className={styles.tableCell}>{campaign.clickRate}%</div>
              <div className={styles.tableCell}>{campaign.conversionRate}%</div>
              <div className={styles.tableCell}>
                {new Date(campaign.createdAt).toLocaleDateString()}
              </div>
              <div className={styles.tableCell}>
                <div className={styles.actionButtons}>
                  <button className={styles.iconButton} title="Edit">✏️</button>
                  <button className={styles.iconButton} title="Duplicate">📋</button>
                  <button className={styles.iconButton} title="Delete">🗑️</button>
                </div>
              </div>
            </div>
          )) : (
            <div className={styles.noCampaignsMessage}>
              No campaigns found.
            </div>
          )}
        </div>
      </div>
    );
  }

  function renderEmailBuilder() {
    return (
      <div className={styles.emailBuilderSection}>
        <div className={styles.sectionHeader}>
          <Heading level={2}>Email Template Builder</Heading>
          <p className={styles.sectionDescription}>
            Create and customize email templates with our drag-and-drop editor
          </p>
        </div>
        
        <div className={styles.emailBuilderContent}>
          <div className={styles.templateSidebar}>
            <div className={styles.sidebarSection}>
              <h4 className={styles.sidebarTitle}>Elements</h4>
              <div className={styles.elementsList}>
                <div className={styles.elementItem}>Text Block</div>
                <div className={styles.elementItem}>Image</div>
                <div className={styles.elementItem}>Button</div>
                <div className={styles.elementItem}>Divider</div>
                <div className={styles.elementItem}>Spacer</div>
                <div className={styles.elementItem}>Social Icons</div>
                <div className={styles.elementItem}>Product</div>
              </div>
            </div>
            
            <div className={styles.sidebarSection}>
              <h4 className={styles.sidebarTitle}>Templates</h4>
              <div className={styles.templateList}>
                <div className={styles.templateItem}>Welcome Email</div>
                <div className={styles.templateItem}>Newsletter</div>
                <div className={styles.templateItem}>Promotion</div>
                <div className={styles.templateItem}>Product Announcement</div>
              </div>
            </div>
          </div>
          
          <div className={styles.emailCanvas}>
            <div className={styles.canvasPlaceholder}>
              <div className={styles.placeholderContent}>
                <div className={styles.placeholderIcon}>✉️</div>
                <Heading level={4}>Drag elements to build your email</Heading>
                <p>Or select a template to get started quickly</p>
              </div>
            </div>
          </div>
          
          <div className={styles.propertiesPanel}>
            <h4 className={styles.panelTitle}>Properties</h4>
            <div className={styles.propertiesContent}>
              <p className={styles.propertiesPlaceholder}>
                Select an element to edit its properties
              </p>
            </div>
          </div>
        </div>
        
        <div className={styles.emailBuilderFooter}>
          <button className={styles.actionButton}>Preview</button>
          <button className={styles.actionButton}>Test Send</button>
          <button className={classNames(styles.actionButton, styles.primary)}>Save Template</button>
        </div>
      </div>
    );
  }

  function renderAnalytics() {
    return (
      <div className={styles.analyticsSection}>
        <div className={styles.sectionHeader}>
          <Heading level={2}>Campaign Analytics</Heading>
          <div className={styles.dateSelector}>
            <select className={styles.periodSelector}>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
              <option>Last 6 months</option>
              <option>Last year</option>
              <option>Custom range</option>
            </select>
          </div>
        </div>
        
        <div className={styles.analyticsOverview}>
          <div className={styles.kpiCards}>
            {DEFAULT_METRICS.map((metric) => (
              <div key={metric.title} className={styles.kpiCard}>
                <h4 className={styles.kpiTitle}>{metric.title}</h4>
                <div className={styles.kpiValue}>{metric.value}</div>
                {metric.change !== undefined && (
                  <div className={classNames(styles.kpiChange, {
                    [styles.positive]: metric.isPositive,
                    [styles.negative]: !metric.isPositive
                  })}>
                    {metric.isPositive ? '↑' : '↓'} {Math.abs(metric.change)}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className={styles.chartsSection}>
          <div className={styles.chartContainer}>
            <h4 className={styles.chartTitle}>Email Performance Trends</h4>
            <div className={styles.chartPlaceholder}>
              <div className={styles.placeholderText}>
                Chart displaying open rates, click rates, and conversions over time
              </div>
            </div>
          </div>
          
          <div className={styles.chartContainer}>
            <h4 className={styles.chartTitle}>Audience Engagement</h4>
            <div className={styles.chartPlaceholder}>
              <div className={styles.placeholderText}>
                Chart showing subscriber engagement metrics
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.reportSection}>
          <div className={styles.sectionSubheader}>
            <Heading level={3}>Campaign Performance Comparison</Heading>
            <button className={styles.exportButton}>Export Report</button>
          </div>
          
          <div className={styles.comparisonTable}>
            <div className={styles.tableHeader}>
              <div className={styles.tableHeaderCell}>Campaign</div>
              <div className={styles.tableHeaderCell}>Sent</div>
              <div className={styles.tableHeaderCell}>Opens</div>
              <div className={styles.tableHeaderCell}>Clicks</div>
              <div className={styles.tableHeaderCell}>Conversions</div>
              <div className={styles.tableHeaderCell}>Revenue</div>
              <div className={styles.tableHeaderCell}>ROI</div>
            </div>
            
            {campaigns.filter(c => c.status === 'Completed' || c.status === 'Active').map((campaign) => (
              <div key={campaign.id} className={styles.tableRow}>
                <div className={styles.tableCell}>{campaign.name}</div>
                <div className={styles.tableCell}>{campaign.emailsSent.toLocaleString()}</div>
                <div className={styles.tableCell}>{Math.round(campaign.emailsSent * campaign.openRate / 100).toLocaleString()} ({campaign.openRate}%)</div>
                <div className={styles.tableCell}>{Math.round(campaign.emailsSent * campaign.clickRate / 100).toLocaleString()} ({campaign.clickRate}%)</div>
                <div className={styles.tableCell}>{Math.round(campaign.emailsSent * campaign.conversionRate / 100).toLocaleString()} ({campaign.conversionRate}%)</div>
                <div className={styles.tableCell}>${(Math.round(campaign.emailsSent * campaign.conversionRate / 100 * 85)).toLocaleString()}</div>
                <div className={styles.tableCell}>{((campaign.conversionRate * 8.5) - 1).toFixed(1)}x</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  function renderSubscribers() {
    return (
      <div className={styles.subscribersSection}>
        <div className={styles.sectionHeader}>
          <Heading level={2}>Email Subscribers</Heading>
          <div className={styles.subscriberActions}>
            <button className={styles.actionButton}>Import</button>
            <button className={styles.actionButton}>Export</button>
            <button className={classNames(styles.actionButton, styles.primary)}>Add Subscriber</button>
          </div>
        </div>
        
        <div className={styles.subscriberStats}>
          <div className={styles.statCard}>
            <h4 className={styles.statTitle}>Total Subscribers</h4>
            <div className={styles.statValue}>24,850</div>
          </div>
          <div className={styles.statCard}>
            <h4 className={styles.statTitle}>Active</h4>
            <div className={styles.statValue}>23,742</div>
          </div>
          <div className={styles.statCard}>
            <h4 className={styles.statTitle}>Unsubscribed</h4>
            <div className={styles.statValue}>1,108</div>
          </div>
          <div className={styles.statCard}>
            <h4 className={styles.statTitle}>Growth Rate</h4>
            <div className={styles.statValue}>+12.5%</div>
          </div>
        </div>
        
        <div className={styles.subscriberLists}>
          <div className={styles.sectionSubheader}>
            <Heading level={3}>Subscriber Lists</Heading>
            <button className={styles.createListButton}>Create List</button>
          </div>
          
          <div className={styles.listTable}>
            <div className={styles.tableHeader}>
              <div className={styles.tableHeaderCell}>List Name</div>
              <div className={styles.tableHeaderCell}>Subscribers</div>
              <div className={styles.tableHeaderCell}>Open Rate</div>
              <div className={styles.tableHeaderCell}>Created</div>
              <div className={styles.tableHeaderCell}>Actions</div>
            </div>
            
            <div className={styles.tableRow}>
              <div className={styles.tableCell}>Main Newsletter</div>
              <div className={styles.tableCell}>24,850</div>
              <div className={styles.tableCell}>38.2%</div>
              <div className={styles.tableCell}>Jan 15, 2023</div>
              <div className={styles.tableCell}>
                <div className={styles.actionButtons}>
                  <button className={styles.iconButton} title="Edit">✏️</button>
                  <button className={styles.iconButton} title="View">👁️</button>
                  <button className={styles.iconButton} title="Delete">🗑️</button>
                </div>
              </div>
            </div>
            
            <div className={styles.tableRow}>
              <div className={styles.tableCell}>Product Updates</div>
              <div className={styles.tableCell}>18,672</div>
              <div className={styles.tableCell}>42.5%</div>
              <div className={styles.tableCell}>Feb 3, 2023</div>
              <div className={styles.tableCell}>
                <div className={styles.actionButtons}>
                  <button className={styles.iconButton} title="Edit">✏️</button>
                  <button className={styles.iconButton} title="View">👁️</button>
                  <button className={styles.iconButton} title="Delete">🗑️</button>
                </div>
              </div>
            </div>
            
            <div className={styles.tableRow}>
              <div className={styles.tableCell}>Promotional Offers</div>
              <div className={styles.tableCell}>15,230</div>
              <div className={styles.tableCell}>31.8%</div>
              <div className={styles.tableCell}>Mar 21, 2023</div>
              <div className={styles.tableCell}>
                <div className={styles.actionButtons}>
                  <button className={styles.iconButton} title="Edit">✏️</button>
                  <button className={styles.iconButton} title="View">👁️</button>
                  <button className={styles.iconButton} title="Delete">🗑️</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.segmentsSection}>
          <div className={styles.sectionSubheader}>
            <Heading level={3}>Audience Segments</Heading>
            <button className={styles.createSegmentButton}>Create Segment</button>
          </div>
          
          <div className={styles.segmentsGrid}>
            <div className={styles.segmentCard}>
              <h4 className={styles.segmentName}>High Engagement</h4>
              <p className={styles.segmentDescription}>Subscribers who open and click frequently</p>
              <div className={styles.segmentCount}>7,452 subscribers</div>
            </div>
            
            <div className={styles.segmentCard}>
              <h4 className={styles.segmentName}>Recent Customers</h4>
              <p className={styles.segmentDescription}>Made a purchase in the last 30 days</p>
              <div className={styles.segmentCount}>3,247 subscribers</div>
            </div>
            
            <div className={styles.segmentCard}>
              <h4 className={styles.segmentName}>Re-engagement</h4>
              <p className={styles.segmentDescription}>Inactive for 90+ days</p>
              <div className={styles.segmentCount}>5,832 subscribers</div>
            </div>
            
            <div className={styles.segmentCard}>
              <h4 className={styles.segmentName}>Premium Members</h4>
              <p className={styles.segmentDescription}>Subscribed to premium tier</p>
              <div className={styles.segmentCount}>2,104 subscribers</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const basePageConfig: Omit<PageLayoutType, 'sections'> = {
    title: 'Marketing Automation',
    description: 'Create, manage, and analyze your marketing campaigns and email automations',
    keywords: 'crm, marketing, email, campaigns, automation, analytics',
    breadcrumbs: [
      { label: 'Dashboard', path: '/' },
      { label: 'Marketing Automation' }
    ],
  };

  const allSections = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      content: renderDashboard()
    },
    {
      id: 'campaigns',
      label: 'Campaigns',
      content: renderCampaigns()
    },
    {
      id: 'email-builder',
      label: 'Email Builder',
      content: renderEmailBuilder()
    },
    {
      id: 'analytics',
      label: 'Analytics',
      content: renderAnalytics()
    },
    {
      id: 'subscribers',
      label: 'Subscribers',
      content: renderSubscribers()
    }
  ];

  const orderedSections = [...allSections];
  const activeSectionIndex = allSections.findIndex(section => section.id === activeSection);

  if (activeSectionIndex > 0) { // if found and not already first
    const activeSec = orderedSections.splice(activeSectionIndex, 1)[0];
    orderedSections.unshift(activeSec);
  }
  // If activeSectionIndex is 0, it's already first.
  // If activeSectionIndex is -1 (not found), sections remain in default order. PageLayout will likely pick the first.

  const pageConfig: PageLayoutType = {
    ...basePageConfig,
    sections: orderedSections,
  };

  return (
    <PageLayout 
      page={pageConfig}
      className={classNames(styles.marketingPage, className)}
      style={style}
    />
  );
}