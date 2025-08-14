import React, { useState } from 'react';
import classNames from 'classnames';
import { PageLayout, PageLayoutType } from '@my-crm/design.layouts.page-layout';
import { Heading } from '@my-crm/design.typography.heading';
import { SupportTicket, SupportTicketPriority, SupportTicketStatus } from './support-type.js';
import styles from './support.module.scss';

export type SupportProps = {
  /**
   * Custom class name for the support page
   */
  className?: string;
  /**
   * Custom styling
   */
  style?: React.CSSProperties;
};

export function Support({ className, style }: SupportProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'open' | 'waiting' | 'resolved'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for ticket stats
  const ticketStats = {
    total: 128,
    open: 47,
    waiting: 23,
    resolved: 58,
  };

  // Mock data for support tickets
  const mockTickets: SupportTicket[] = [
    {
      id: 'T-1001',
      title: 'Cannot access customer dashboard',
      description: 'When trying to log in to the customer dashboard, I get a 404 error.',
      customerName: 'John Doe',
      customerEmail: 'john.doe@example.com',
      created: '2023-11-10T09:30:00Z',
      updated: '2023-11-10T14:45:00Z',
      status: 'new',
      priority: 'high',
      category: 'Access Issues',
    },
    {
      id: 'T-1002',
      title: 'Need help setting up email integration',
      description: 'We need assistance integrating our email marketing system with the CRM.',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.j@acme.co',
      created: '2023-11-09T16:20:00Z',
      updated: '2023-11-10T11:15:00Z',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'Mike Smith',
      category: 'Integration',
    },
    {
      id: 'T-1003',
      title: 'Data export feature not working',
      description: 'When trying to export contact data, the system hangs and no file is generated.',
      customerName: 'David Wilson',
      customerEmail: 'd.wilson@techfirm.com',
      created: '2023-11-08T10:10:00Z',
      updated: '2023-11-09T15:30:00Z',
      status: 'waiting',
      priority: 'medium',
      assignedTo: 'Lisa Chen',
      category: 'Data Management',
    },
    {
      id: 'T-1004',
      title: 'Critical: Payment processing error',
      description: 'Customers are unable to complete payments. Error code: PAY-5501.',
      customerName: 'Michael Brown',
      customerEmail: 'm.brown@globex.org',
      created: '2023-11-10T08:05:00Z',
      updated: '2023-11-10T08:15:00Z',
      status: 'new',
      priority: 'critical',
      category: 'Billing',
    },
    {
      id: 'T-1005',
      title: 'How to add multiple users to an account?',
      description: 'Need documentation on adding team members to our account.',
      customerName: 'Emma Davis',
      customerEmail: 'emma@startupinc.net',
      created: '2023-11-07T14:20:00Z',
      updated: '2023-11-09T09:45:00Z',
      status: 'resolved',
      priority: 'low',
      assignedTo: 'James Taylor',
      category: 'Account Management',
    },
    {
      id: 'T-1006',
      title: 'Feature request: Custom dashboards',
      description: 'Would like to request custom dashboard functionality for different team roles.',
      customerName: 'Robert Martinez',
      customerEmail: 'r.martinez@bigcorp.com',
      created: '2023-11-05T11:25:00Z',
      updated: '2023-11-08T16:40:00Z',
      status: 'closed',
      priority: 'low',
      assignedTo: 'Alex Wong',
      category: 'Feature Request',
    },
  ];

  // Filter tickets based on active tab, search query, and filters
  const filteredTickets = mockTickets.filter((ticket) => {
    // Tab filtering
    if (activeTab === 'open' && (ticket.status === 'closed' || ticket.status === 'resolved')) {
      return false;
    }
    if (activeTab === 'waiting' && ticket.status !== 'waiting') {
      return false;
    }
    if (activeTab === 'resolved' && ticket.status !== 'resolved' && ticket.status !== 'closed') {
      return false;
    }

    // Status filtering
    if (statusFilter !== 'all' && ticket.status !== statusFilter) {
      return false;
    }

    // Priority filtering
    if (priorityFilter !== 'all' && ticket.priority !== priorityFilter) {
      return false;
    }

    // Search query filtering
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        ticket.title.toLowerCase().includes(query) ||
        ticket.customerName.toLowerCase().includes(query) ||
        ticket.customerEmail.toLowerCase().includes(query) ||
        ticket.id.toLowerCase().includes(query)
      );
    }

    return true;
  });

  // Calculate pagination
  const ticketsPerPage = 5;
  const totalPages = Math.ceil(filteredTickets.length / ticketsPerPage);
  const startIndex = (currentPage - 1) * ticketsPerPage;
  const paginatedTickets = filteredTickets.slice(startIndex, startIndex + ticketsPerPage);

  const pageLayoutConfig: PageLayoutType = {
    title: 'Support Management',
    description: 'Manage customer support tickets and inquiries',
    breadcrumbs: [
      { label: 'Dashboard', path: '/' },
      { label: 'Support' },
    ],
  };

  // Format date to readable string
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Get status tag class name
  const getStatusClassName = (status: SupportTicketStatus) => {
    const statusMap: Record<SupportTicketStatus, string> = {
      new: styles.new,
      'in-progress': styles.inProgress,
      waiting: styles.waiting,
      resolved: styles.resolved,
      closed: styles.closed,
    };
    return statusMap[status];
  };

  // Get priority tag class name
  const getPriorityClassName = (priority: SupportTicketPriority) => {
    const priorityMap: Record<SupportTicketPriority, string> = {
      low: styles.low,
      medium: styles.medium,
      high: styles.high,
      critical: styles.critical,
    };
    return priorityMap[priority];
  };

  // Format status for display
  const formatStatus = (status: SupportTicketStatus) => {
    const statusFormatMap: Record<SupportTicketStatus, string> = {
      new: 'New',
      'in-progress': 'In Progress',
      waiting: 'Waiting',
      resolved: 'Resolved',
      closed: 'Closed',
    };
    return statusFormatMap[status];
  };

  return (
    <div className={classNames(styles.supportPage, className)} style={style}>
      <PageLayout page={pageLayoutConfig}>
        <div className={styles.mainContent}>
          <div className={styles.header}>
            <Heading level={2}>Support Management</Heading>
          </div>

          <div className={styles.statsContainer}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{ticketStats.total}</div>
              <div className={styles.statLabel}>Total Tickets</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{ticketStats.open}</div>
              <div className={styles.statLabel}>Open Tickets</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{ticketStats.waiting}</div>
              <div className={styles.statLabel}>Waiting Response</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{ticketStats.resolved}</div>
              <div className={styles.statLabel}>Resolved</div>
            </div>
          </div>

          <div className={styles.tabsContainer}>
            <div className={styles.tabHeader}>
              <button 
                className={classNames(styles.tabButton, { [styles.active]: activeTab === 'all' })} 
                onClick={() => setActiveTab('all')}
              >
                All Tickets
              </button>
              <button 
                className={classNames(styles.tabButton, { [styles.active]: activeTab === 'open' })} 
                onClick={() => setActiveTab('open')}
              >
                Open
              </button>
              <button 
                className={classNames(styles.tabButton, { [styles.active]: activeTab === 'waiting' })} 
                onClick={() => setActiveTab('waiting')}
              >
                Waiting
              </button>
              <button 
                className={classNames(styles.tabButton, { [styles.active]: activeTab === 'resolved' })} 
                onClick={() => setActiveTab('resolved')}
              >
                Resolved
              </button>
            </div>

            <div className={styles.filterBar}>
              <input
                type="text"
                placeholder="Search tickets..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <select
                className={styles.filterSelect}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="in-progress">In Progress</option>
                <option value="waiting">Waiting</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
              <select
                className={styles.filterSelect}
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="all">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
              <button className={styles.createButton}>
                Create Ticket
              </button>
            </div>

            {paginatedTickets.length > 0 ? (
              <table className={styles.ticketsTable}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Customer</th>
                    <th>Created</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Assigned To</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedTickets.map((ticket) => (
                    <tr key={ticket.id}>
                      <td>{ticket.id}</td>
                      <td>{ticket.title}</td>
                      <td>{ticket.customerName}</td>
                      <td>{formatDate(ticket.created)}</td>
                      <td>
                        <span className={classNames(styles.statusTag, getStatusClassName(ticket.status))}>
                          {formatStatus(ticket.status)}
                        </span>
                      </td>
                      <td>
                        <span className={classNames(styles.priorityTag, getPriorityClassName(ticket.priority))}>
                          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                        </span>
                      </td>
                      <td>{ticket.assignedTo || '-'}</td>
                      <td>
                        <button className={styles.actionButton}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-large)' }}>
                <p>No tickets found matching your criteria.</p>
              </div>
            )}

            {filteredTickets.length > ticketsPerPage && (
              <div className={styles.paginationContainer}>
                <span className={styles.paginationText}>
                  Showing {startIndex + 1}-{Math.min(startIndex + ticketsPerPage, filteredTickets.length)} of {filteredTickets.length}
                </span>
                <button
                  className={styles.paginationButton}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={classNames(styles.paginationButton, {
                      [styles.active]: page === currentPage,
                    })}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
                <button
                  className={styles.paginationButton}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </PageLayout>
    </div>
  );
}