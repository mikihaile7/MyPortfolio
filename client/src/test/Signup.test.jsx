import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Signup from '../pages/Signup.jsx';
import { renderAs } from './helpers.jsx';

async function fillForm(password, confirm) {
  await userEvent.type(screen.getByLabelText('Full Name'), 'Test Student');
  await userEvent.type(screen.getByLabelText('Email'), 'student@test.com');
  await userEvent.type(screen.getByLabelText('Password'), password);
  await userEvent.type(screen.getByLabelText('Confirm Password'), confirm);
  await userEvent.click(screen.getByRole('button', { name: 'Sign Up' }));
}

describe('Sign Up form', () => {
  beforeEach(() => vi.stubGlobal('fetch', vi.fn()));
  afterEach(() => vi.unstubAllGlobals());

  it('rejects a password shorter than 6 characters', async () => {
    renderAs(null, <Signup />);
    await fillForm('abc', 'abc');
    expect(screen.getByText('Password must be at least 6 characters.')).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('rejects passwords that do not match', async () => {
    renderAs(null, <Signup />);
    await fillForm('secret1', 'secret2');
    expect(screen.getByText('Passwords do not match.')).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });
});
