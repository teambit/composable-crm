import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { ContactList } from './contact-list.js';
import type { ContactType } from './contact-type.js';

const mockContacts: ContactType[] = [
  {
    id: '1',
    name: 'Alice Wonderland',
    email: 'alice.wonderland@example.com',
    phone: '555-0101',
    company: 'Wonderland Enterprises',
    position: 'Chief Curiosity Officer',
    tags: ['VIP', 'Lead'],
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    lastContacted: '2023-10-26T10:00:00Z',
    status: 'active',
  },
  {
    id: '2',
    name: 'Bob The Builder',
    email: 'bob.builder@example.com',
    phone: '555-0102',
    company: 'BuildIt Right Inc.',
    position: 'Lead Architect',
    tags: ['Client', 'Construction'],
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    lastContacted: '2023-10-25T14:30:00Z',
    status: 'active',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie.brown@example.com',
    phone: '555-0103',
    company: 'Peanuts Co.',
    position: 'Happiness Manager',
    tags: ['Prospect'],
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    lastContacted: '2023-09-15T09:00:00Z',
    status: 'inactive',
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana.prince@example.com',
    phone: '555-0104',
    company: 'Themyscira Corp',
    position: 'Ambassador',
    tags: ['Key Account', 'Hero'],
  },
  {
    id: '5',
    name: 'Edward Scissorhands',
    email: 'edward.s@example.com',
    company: 'Artful Cuts',
    tags: ['Artist', 'Local Business'],
  },
];

export const BasicContactList = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-background)' }}>
        <ContactList contacts={mockContacts} title="Team Contacts" />
      </div>
    </MyCrmTheme>
  </MemoryRouter>
);

export const ContactListWithGridLayout = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-background)' }}>
        <ContactList contacts={mockContacts} title="Client Directory (Grid View)" gridLayout />
      </div>
    </MyCrmTheme>
  </MemoryRouter>
);

export const ContactListWithSelection = () => {
  const [selectedContact, setSelectedContact] = React.useState<ContactType | null>(null);

  const handleSelect = (contact: ContactType) => {
    setSelectedContact(contact);
    // In a real app, you might navigate or show a detail modal
    alert(`Selected: ${contact.name}`);
  };

  return (
    <MemoryRouter>
      <MyCrmTheme>
        <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-background)' }}>
          {selectedContact && (
            <div style={{ marginBottom: 'var(--spacing-medium)', padding: 'var(--spacing-default)', backgroundColor: 'var(--colors-surface-secondary)', borderRadius: 'var(--borders-radius-medium)' }}>
              <p style={{ color: 'var(--colors-text-primary)'}}>Last Selected: <strong>{selectedContact.name}</strong> ({selectedContact.email})</p>
            </div>
          )}
          <ContactList
            contacts={mockContacts.slice(0, 3)}
            title="Selectable Contacts"
            onSelectContact={handleSelect}
          />
        </div>
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const EmptyContactList = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-background)' }}>
        <ContactList contacts={[]} title="No Contacts Yet" />
      </div>
    </MyCrmTheme>
  </MemoryRouter>
);

export const ContactListWithFewItemsInGrid = () => (
    <MemoryRouter>
      <MyCrmTheme>
        <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-background)' }}>
          <ContactList contacts={mockContacts.slice(0, 2)} title="Small Client List (Grid)" gridLayout />
        </div>
      </MyCrmTheme>
    </MemoryRouter>
  );