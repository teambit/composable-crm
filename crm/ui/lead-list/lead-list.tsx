import React from 'react';
import classNames from 'classnames';
import { Card } from '@my-crm/design.content.card';
import { Heading } from '@my-crm/design.typography.heading';
import { Paragraph } from '@my-crm/design.typography.paragraph';
import { Flex } from '@my-crm/design.layouts.flex';
import { Badge } from '@my-crm/design.content.badge';
import { Lead, leadStatusColorMap } from './lead-type.js';
import styles from './lead-list.module.scss';

export type LeadListProps = {
  /**
   * Array of lead objects to display
   */
  leads?: Lead[];
  
  /**
   * Optional title for the lead list
   */
  title?: string;
  
  /**
   * Optional subtitle/description
   */
  subtitle?: string;
  
  /**
   * Function to handle when a lead card is clicked
   */
  onLeadClick?: (leadId: string) => void;
  
  /**
   * Whether to show loading state
   * @default false
   */
  loading?: boolean;

  /**
   * Error message to display if leads cannot be loaded
   */
  error?: string;
  
  /**
   * Optional class name for additional styling
   */
  className?: string;
  
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

const defaultLeads: Lead[] = [
  {
    id: '1',
    name: 'Anna Johnson',
    email: 'anna.johnson@example.com',
    company: 'Tech Innovations Inc.',
    position: 'Marketing Director',
    phone: '(555) 123-4567',
    status: 'qualified',
    createdAt: '2023-05-15T10:30:00Z',
    lastContactedAt: '2023-06-03T14:45:00Z',
    dealValue: 75000,
    source: 'Website',
    tags: ['marketing', 'high-value']
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    company: 'Global Solutions Ltd.',
    position: 'CTO',
    phone: '(555) 987-6543',
    status: 'proposal',
    createdAt: '2023-04-22T09:15:00Z',
    lastContactedAt: '2023-06-01T11:20:00Z',
    dealValue: 120000,
    source: 'Referral',
    tags: ['tech', 'enterprise']
  },
  {
    id: '3',
    name: 'Sarah Williams',
    email: 'sarah.williams@example.com',
    company: 'Creative Designs Co.',
    position: 'CEO',
    phone: '(555) 456-7890',
    status: 'new',
    createdAt: '2023-06-05T08:45:00Z',
    source: 'Conference',
    tags: ['design', 'new-lead']
  },
  {
    id: '4',
    name: 'David Rodriguez',
    email: 'david.rodriguez@example.com',
    company: 'Finance Partners Group',
    position: 'Finance Manager',
    status: 'contacted',
    createdAt: '2023-05-29T13:10:00Z',
    lastContactedAt: '2023-06-02T10:05:00Z',
    dealValue: 50000,
    source: 'LinkedIn',
    tags: ['finance']
  }
];

/**
 * LeadList component displays a grid of leads with their details in cards.
 * It supports showing lead status, basic information, and actions.
 */
export function LeadList({
  leads = defaultLeads,
  title = 'Sales Leads',
  subtitle = 'Manage and track your potential customers',
  onLeadClick,
  loading = false,
  error,
  className,
  style
}: LeadListProps) {
  
  const handleLeadClick = (leadId: string) => {
    if (onLeadClick) {
      onLeadClick(leadId);
    }
  };
  
  // Function to format date to a more readable format
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };
  
  // Function to format currency
  const formatCurrency = (value?: number) => {
    if (value === undefined) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };
  
  // Render loading state
  if (loading) {
    return (
      <div className={classNames(styles.leadListContainer, className)} style={style}>
        <Heading level={2} className={styles.header}>{title}</Heading>
        {subtitle && <Paragraph className={styles.subheader}>{subtitle}</Paragraph>}
        <Flex direction="column" alignItems="center" gap="var(--spacing-medium)">
          <Paragraph>Loading leads...</Paragraph>
        </Flex>
      </div>
    );
  }
  
  // Render error state
  if (error) {
    return (
      <div className={classNames(styles.leadListContainer, className)} style={style}>
        <Heading level={2} className={styles.header}>{title}</Heading>
        {subtitle && <Paragraph className={styles.subheader}>{subtitle}</Paragraph>}
        <div className={styles.emptyState}>
          <Heading level={3} variant="body">Error Loading Leads</Heading>
          <Paragraph>{error}</Paragraph>
        </div>
      </div>
    );
  }
  
  // Render empty state if no leads
  if (leads.length === 0) {
    return (
      <div className={classNames(styles.leadListContainer, className)} style={style}>
        <Heading level={2} className={styles.header}>{title}</Heading>
        {subtitle && <Paragraph className={styles.subheader}>{subtitle}</Paragraph>}
        <div className={styles.emptyState}>
          <Heading level={3} variant="body">No Leads Found</Heading>
          <Paragraph>Start adding leads to track potential customers.</Paragraph>
        </div>
      </div>
    );
  }
  
  return (
    <div className={classNames(styles.leadListContainer, className)} style={style}>
      <Heading level={2} className={styles.header}>{title}</Heading>
      {subtitle && <Paragraph className={styles.subheader}>{subtitle}</Paragraph>}
      
      <div className={styles.leadGrid}>
        {leads.map((lead) => {
          const statusConfig = leadStatusColorMap[lead.status];
          const isClickable = !!onLeadClick;
          
          return (
            <div
              key={lead.id}
              className={styles.leadCard}
              onClick={isClickable ? () => handleLeadClick(lead.id) : undefined}
              onKeyDown={isClickable ? (e) => { if (e.key === 'Enter' || e.key === ' ') handleLeadClick(lead.id); } : undefined}
              role={isClickable ? 'button' : undefined}
              tabIndex={isClickable ? 0 : undefined}
              style={isClickable ? { cursor: 'pointer' } : {}}
            >
              <Card 
                variant="elevated"
                interactive={isClickable}
              >
                <div className={styles.leadCardContent}>
                  <div className={styles.leadInfo}>
                    <div className={styles.leadName}>{lead.name}</div>
                    <div>{lead.position ? `${lead.position}, ` : ''}{lead.company}</div>
                    <div className={styles.leadMeta}>
                      <span className={styles.leadMetaItem}>
                        {lead.email}
                      </span>
                    </div>
                    {lead.phone && (
                      <div className={styles.leadMeta}>
                        <span className={styles.leadMetaItem}>
                          {lead.phone}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className={styles.leadCardFooter}>
                    <Badge
                      label={statusConfig.label}
                      color={statusConfig.color}
                      variant="filled"
                      size="small"
                    />
                    <div className={styles.leadMeta}>
                      {lead.dealValue && (
                        <span>Value: {formatCurrency(lead.dealValue)}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className={styles.leadMeta}>
                    <span>Created: {formatDate(lead.createdAt)}</span>
                    {lead.lastContactedAt && (
                      <span>Last Contact: {formatDate(lead.lastContactedAt)}</span>
                    )}
                  </div>
                  
                  {lead.tags && lead.tags.length > 0 && (
                    <Flex gap="var(--spacing-xs)" wrap="wrap">
                      {lead.tags.map((tag) => (
                        <Badge
                          key={tag}
                          label={tag}
                          color="neutral"
                          variant="subtle"
                          size="small"
                        />
                      ))}
                    </Flex>
                  )}
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}