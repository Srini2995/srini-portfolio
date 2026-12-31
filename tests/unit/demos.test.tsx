import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DatePicker } from '@/app/health/date-picker';
import InsuranceForm from '@/sections/insurance/demo';
import RewardsApp from '@/sections/rewards/demo';

describe('insurance form', () => {
  it('changes the price with the animal', async () => {
    render(<InsuranceForm />);
    const price = screen.getByRole('status');
    const before = price.textContent;
    await userEvent.click(screen.getByRole('radio', { name: 'Horse' }));
    expect(price.textContent).not.toBe(before);
  });

  it('can be migrated with the keyboard alone', () => {
    render(<InsuranceForm />);
    const slider = screen.getByRole('slider', { name: 'Migrated to React' });
    fireEvent.keyDown(slider, { key: 'End' });
    expect(slider).toHaveAttribute('aria-valuenow', '100');
    expect(screen.getByText(/Fully migrated/)).toBeInTheDocument();
    fireEvent.keyDown(slider, { key: 'ArrowRight' });
    expect(slider).toHaveAttribute('aria-valuenow', '95');
  });
});

describe('rewards app', () => {
  it('switches words, money and language together', async () => {
    const { container } = render(<RewardsApp />);
    await userEvent.click(screen.getByRole('button', { name: 'France' }));
    expect(screen.getByText('Bonjour Maya, vous avez')).toBeInTheDocument();
    expect(screen.getByText(/15,60/)).toBeInTheDocument();
    expect(container.querySelector('div[lang="fr-FR"]')).not.toBeNull();
  });

  it('counts clipped coupons', async () => {
    render(<RewardsApp />);
    await userEvent.click(screen.getByRole('button', { name: 'Clip, Shampoo' }));
    expect(screen.getByRole('status')).toHaveTextContent('1 coupon clipped');
  });
});

describe('date picker', () => {
  const setup = () => {
    const onChange = vi.fn<(day: string) => void>();
    render(<DatePicker today="2026-12-31" value="2027-01-01" onChange={onChange} />);
    return { onChange, grid: screen.getByRole('grid') };
  };

  it('keeps one day in the tab order', () => {
    const { grid } = setup();
    const reachable = within(grid)
      .getAllByRole('button')
      .filter((button) => button.tabIndex === 0);
    expect(reachable).toHaveLength(1);
  });

  it('moves focus with the arrow keys and picks with a click', async () => {
    const { grid, onChange } = setup();
    fireEvent.keyDown(grid, { key: 'ArrowDown' });
    const eighth = screen.getByRole('button', { name: /, 8 January 2027$/ });
    expect(eighth).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('2027-01-08');
  });

  it('explains closed days and refuses to pick them', async () => {
    const { onChange } = setup();
    const sunday = screen.getByRole('button', { name: /, 3 January 2027, closed on Sundays/ });
    await userEvent.click(sunday);
    expect(onChange).not.toHaveBeenCalled();
  });
});
