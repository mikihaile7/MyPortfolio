import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthContext.jsx';

const people = {
  user: { _id: '1', name: 'Test Student', email: 'student@test.com', role: 'user' },
  admin: { _id: '2', name: 'Site Admin', email: 'admin@test.com', role: 'admin' },
};

// Renders a component inside the router + auth providers, optionally signed in as a role
export function renderAs(role, ui, { route = '/' } = {}) {
  sessionStorage.clear();
  if (role) sessionStorage.setItem('jwt', JSON.stringify({ token: 'fake-token', user: people[role] }));
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AuthProvider>
  );
}

export const jsonResponse = (data, ok = true) => ({ ok, status: ok ? 200 : 400, json: async () => data });
