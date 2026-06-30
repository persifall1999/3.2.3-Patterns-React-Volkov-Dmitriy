import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom'
import App from './App';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), 
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

const mockApiResponse = {
  launches: [
    {
      flight_number: 1,
      mission_name: 'Falcon Mission',
      details: 'Successful mock',
      rocket: { rocket_name: 'Falcon Test' },
      links: { 
        mission_patch: 'https://img.com', 
        mission_patch_small: 'https://img.com' 
      }
    }
  ]
};

describe('Сценарии тестирования', () => {
  beforeEach(() => {
    
    vi.stubGlobal('fetch', vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockApiResponse),
      })
    ));
  });

  it('должен отображать лоадер при старте, a затем рендерить список карточек', async () => {
    render(<App />);

    const loader = document.querySelector('.mantine-Loader-root');
    expect(loader).toBeInTheDocument();

    const missionCardTitle = await screen.findByText('Falcon Mission');
    expect(missionCardTitle).toBeInTheDocument();

    expect(screen.getByText('Falcon Test')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /see more/i })).toBeInTheDocument();
  });

  it('должен открывать модальное окно при клике на конпку "See more" и закрывать его на крестик', async () => {
    const user = userEvent.setup()
    render(<App />);

    const seeMoreBtn = await screen.findByRole('button', { name: /see more/i });

    await user.click(seeMoreBtn);

    const modalHeader = await screen.findByRole('heading', { level: 3, name: 'Falcon Mission' });
    expect(modalHeader).toBeInTheDocument();

    expect(screen.getByText('Successful mock')).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: 'x' });
    await user.click(closeBtn);

    await waitFor(() => {
      expect(screen.queryByText('Successful mock')).not.toBeInTheDocument();
    });
  });
});