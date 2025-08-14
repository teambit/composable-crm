import React from 'react';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CrmApp } from './crm-app.js';
import styles from './crm-app.module.scss';

describe('CrmApp Component', () => {
  it('renders the navigation with links', () => {
    const { container } = render(
      <MyCrmTheme>
        <MemoryRouter>
          <CrmApp />
        </MemoryRouter>
      </MyCrmTheme>
    );

    const navList = container.querySelector(`.${styles.navList}`);
    expect(navList).toBeInTheDocument();

    const links = container.querySelectorAll(`.${styles.navLink}`);
    expect(links.length).toBeGreaterThan(0);
  });
});
