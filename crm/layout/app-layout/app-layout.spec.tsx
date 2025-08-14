import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppLayout } from './app-layout.js';
import type { PageLayoutType } from '@my-crm/design.layouts.page-layout';
import styles from './app-layout.module.scss';

describe('AppLayout', () => {
  const page: PageLayoutType = {
    title: 'Test Page',
  };

  it('should render the sidebar', () => {
    const { container } = render(
      <MemoryRouter>
        <AppLayout page={page}>
          <div>Test Content</div>
        </AppLayout>
      </MemoryRouter>
    );
    const sidebar = container.querySelector(`.${styles.sidebar}`);
    expect(sidebar).toBeInTheDocument();
  });

  it('should render the main content', () => {
    const { container } = render(
      <MemoryRouter>
        <AppLayout page={page}>
          <div>Test Content</div>
        </AppLayout>
      </MemoryRouter>
    );
    const mainContent = container.querySelector(`.${styles.mainContent}`);
    expect(mainContent).toBeInTheDocument();
  });

  it('should render the children content', () => {
    render(
      <MemoryRouter>
        <AppLayout page={page}>
          <div>Test Content</div>
        </AppLayout>
      </MemoryRouter>
    );
    const textElement = screen.getByText('Test Content');
    expect(textElement).toBeInTheDocument();
  });
});