// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import CityCard from '../components/CityCard.jsx';
import { request } from '../api.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const city = {
  _id: '1',
  name: 'Pune',
  weather: { temperature: 31.6, condition: 'Clear', description: 'clear sky', sunrise: 1000, sunset: 40000, timezone: 19800 },
};

test('shows the city and rounded temperature', () => {
  render(<CityCard city={city} onOpen={() => {}} onRemove={() => {}} />);
  expect(screen.getByRole('heading', { name: 'Pune' })).toBeTruthy();
  expect(screen.getByText('32°')).toBeTruthy();
});

test('removes the city by id', () => {
  const onRemove = vi.fn();
  render(<CityCard city={city} onOpen={() => {}} onRemove={onRemove} />);
  fireEvent.click(screen.getByText('Remove'));
  expect(onRemove).toHaveBeenCalledWith('1');
});

test('explains when the server is unreachable', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  await expect(request('/cities')).rejects.toThrow('Cannot reach the server');
});
