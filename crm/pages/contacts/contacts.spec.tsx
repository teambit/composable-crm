import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Contacts } from './contacts.js';
import styles from './contacts.module.scss';

describe('Contacts Component', () => {
  it('should render the contacts page with a search input', () => {
    const { container } = render(
      <MemoryRouter>
        <Contacts />
      </MemoryRouter>
    );

    const searchInput = container.querySelector(`.${styles.searchInput}`) as HTMLInputElement;
    expect(searchInput).toBeInTheDocument();
  });

  it('should filter contacts based on search input', () => {
    const { container } = render(
      <MemoryRouter>
        <Contacts />
      </MemoryRouter>
    );

    const searchInput = container.querySelector(`.${styles.searchInput}`) as HTMLInputElement;
    fireEvent.change(searchInput, { target: { value: 'Jane Smith' } });

    const contactListTitle = container.querySelector('.container > .title');
    expect(contactListTitle?.textContent).toContain('1 Contact');
  });

  it('should toggle between list and grid views', () => {
    const { container } = render(
      <MemoryRouter>
        <Contacts />
      </MemoryRouter>
    );

    const gridViewButton = container.querySelector(`[aria-label="Grid view"]`) as HTMLButtonElement;
    fireEvent.click(gridViewButton);

    expect(gridViewButton.classList.contains(styles.active)).toBe(true);
  });
});