import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Projects from '../pages/Projects.jsx';
import { renderAs, jsonResponse } from './helpers.jsx';

const project = {
  _id: 'p1',
  title: 'Smart Parking System',
  description: 'Systems design project',
  completion: '2025-12-15T00:00:00.000Z',
};

describe('Projects page', () => {
  beforeEach(() => vi.stubGlobal('fetch', vi.fn(async () => jsonResponse([project]))));
  afterEach(() => vi.unstubAllGlobals());

  it('lists projects from the API', async () => {
    renderAs(null, <Projects />);
    expect(await screen.findByText('Smart Parking System')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/projects', expect.objectContaining({ method: 'GET' }));
  });

  it('shows the stored completion day in every time zone', async () => {
    renderAs(null, <Projects />);
    expect(await screen.findByText('Completed December 15, 2025')).toBeInTheDocument();
  });

  it('is read-only for a regular user', async () => {
    renderAs('user', <Projects />);
    await screen.findByText('Smart Parking System');
    expect(screen.queryByRole('button', { name: '+ Add' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  });

  it('lets the admin delete a project', async () => {
    vi.stubGlobal('confirm', () => true);
    renderAs('admin', <Projects />);
    await userEvent.click(await screen.findByRole('button', { name: 'Delete' }));
    await waitFor(() => expect(screen.queryByText('Smart Parking System')).not.toBeInTheDocument());
    expect(fetch).toHaveBeenLastCalledWith(
      '/api/projects/p1',
      expect.objectContaining({
        method: 'DELETE',
        headers: expect.objectContaining({ Authorization: 'Bearer fake-token' }),
      })
    );
  });

  it('shows an error when the API fails', async () => {
    fetch.mockResolvedValue(jsonResponse({ error: 'Database unavailable' }, false));
    renderAs(null, <Projects />);
    expect(await screen.findByText('Database unavailable')).toBeInTheDocument();
  });
});
