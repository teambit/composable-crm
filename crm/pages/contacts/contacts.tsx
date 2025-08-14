import React, { useState, useCallback } from 'react';
import classNames from 'classnames';
import { PageLayout, PageLayoutType } from '@my-crm/design.layouts.page-layout';
import { ContactList } from '@my-crm/crm.ui.contact-list';
import { ContactType } from './contact-type.js';
import { GridIcon } from './grid-icon.js';
import { ListIcon } from './list-icon.js';
import { AddIcon } from './add-icon.js';
import styles from './contacts.module.scss';

export type ContactsProps = {
  /**
   * Optional custom class name
   */
  className?: string;
  
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * Mock contacts data for the component
 */
const MOCK_CONTACTS: ContactType[] = [
  {
    id: '1',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '(555) 123-4567',
    company: 'Acme Corporation',
    position: 'Marketing Director',
    tags: ['VIP', 'Client'],
    avatar: 'https://randomuser.me/api/portraits/women/8.jpg',
    lastContacted: '2023-11-02T14:30:00Z',
    status: 'active',
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '(555) 987-6543',
    company: 'Tech Innovations',
    position: 'CEO',
    tags: ['Decision Maker', 'Enterprise'],
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    lastContacted: '2023-10-28T09:15:00Z',
    status: 'active',
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    phone: '(555) 456-7890',
    company: 'Global Solutions',
    position: 'Sales Manager',
    tags: ['Lead', 'Retail'],
    avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
    lastContacted: '2023-10-20T16:45:00Z',
    status: 'inactive',
  },
  {
    id: '4',
    name: 'Michael Chen',
    email: 'michael.c@example.com',
    phone: '(555) 234-5678',
    company: 'Digital Creatives',
    position: 'Product Designer',
    tags: ['Prospect', 'SMB'],
    avatar: 'https://randomuser.me/api/portraits/men/35.jpg',
    lastContacted: '2023-11-01T11:20:00Z',
    status: 'active',
  },
  {
    id: '5',
    name: 'Emily Wilson',
    email: 'e.wilson@example.com',
    phone: '(555) 876-5432',
    company: 'Bright Horizons',
    position: 'HR Director',
    tags: ['Client', 'Services'],
    avatar: 'https://randomuser.me/api/portraits/women/17.jpg',
    lastContacted: '2023-10-15T13:10:00Z',
    status: 'active',
  },
  {
    id: '6',
    name: 'Robert Martinez',
    email: 'robert.m@example.com',
    phone: '(555) 345-6789',
    company: 'Advanced Analytics',
    position: 'Data Scientist',
    tags: ['Technical', 'Lead'],
    avatar: 'https://randomuser.me/api/portraits/men/28.jpg',
    lastContacted: '2023-09-30T10:00:00Z',
    status: 'inactive',
  },
];

/**
 * A page component for displaying and managing CRM contacts
 */
export function Contacts({ className, style }: ContactsProps): React.JSX.Element {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');
  const [isGridView, setIsGridView] = useState(false);
  
  // Extract unique tags from contacts for the filter dropdown
  const uniqueTags = React.useMemo(() => {
    const tagsSet = new Set<string>();
    MOCK_CONTACTS.forEach(contact => {
      if (contact.tags) {
        contact.tags.forEach(tag => tagsSet.add(tag));
      }
    });
    return Array.from(tagsSet);
  }, []);
  
  // Filter contacts based on search term, status and tag filters
  const filteredContacts = React.useMemo(() => {
    return MOCK_CONTACTS.filter(contact => {
      const matchesSearch = 
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (contact.email && contact.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (contact.company && contact.company.toLowerCase().includes(searchTerm.toLowerCase()));
        
      const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
      
      const matchesTag = tagFilter === 'all' || 
        (contact.tags && contact.tags.some(tag => tag === tagFilter));
        
      return matchesSearch && matchesStatus && matchesTag;
    });
  }, [searchTerm, statusFilter, tagFilter]);
  
  // Page configuration for PageLayout component
  const pageDetails: PageLayoutType = {
    title: 'Contacts Management',
    description: 'Manage your CRM contacts, view details, and track interactions',
    breadcrumbs: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Contacts' },
    ],
  };
  
  const handleContactSelect = useCallback((contact: ContactType) => {
    // In a real implementation, this would navigate to the contact detail page
    alert(`Selected contact: ${contact.name}`);
  }, []);
  
  const handleAddContact = useCallback(() => {
    // In a real implementation, this would open a form or modal to add a new contact
    alert('Add new contact (implementation would open a form)');
  }, []);
  
  return (
    <div className={classNames(styles.contactsPage, className)} style={style}>
      <PageLayout page={pageDetails}>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search contacts..."
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className={styles.filterContainer}>
            <select 
              className={styles.filterSelect}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="lead">Lead</option>
            </select>
            
            <select 
              className={styles.filterSelect}
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value)}
            >
              <option value="all">All Tags</option>
              {uniqueTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
            
            <button
              className={styles.addContactButton}
              onClick={handleAddContact}
            >
              <span className={styles.addIcon}><AddIcon /></span>
              Add Contact
            </button>
          </div>
          
          <div className={styles.viewToggle}>
            <button
              className={classNames(
                styles.viewToggleButton,
                !isGridView && styles.active
              )}
              onClick={() => setIsGridView(false)}
              aria-label="List view"
            >
              <ListIcon />
            </button>
            <button
              className={classNames(
                styles.viewToggleButton,
                isGridView && styles.active
              )}
              onClick={() => setIsGridView(true)}
              aria-label="Grid view"
            >
              <GridIcon />
            </button>
          </div>
        </div>
        
        <div className={styles.contactsWrapper}>
          {filteredContacts.length > 0 ? (
            <ContactList
              contacts={filteredContacts}
              title={`${filteredContacts.length} Contact${filteredContacts.length !== 1 ? 's' : ''}`}
              gridLayout={isGridView}
              onSelectContact={handleContactSelect}
            />
          ) : (
            <div className={styles.noResults}>
              <h3>No contacts found</h3>
              <p>Try adjusting your search or filters to find what you're looking for.</p>
            </div>
          )}
        </div>
      </PageLayout>
    </div>
  );
}