import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ContactModal from './ContactModal';

describe('ContactModal', () => {
  it('renders the modal content when open and closes on dismissal', () => {
    const onClose = vi.fn();
    const { rerender } = render(<ContactModal isOpen={true} onClose={onClose} />);

    const dialog = screen.getByRole('dialog', { name: /let's connect/i });
    expect(dialog).toHaveAttribute('open');
    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByText(/Let's Connect!/i)).toBeInTheDocument();

    const close = screen.getByRole('button', { name: /close modal/i });
    const email = screen.getByRole('link');
    close.focus();
    fireEvent.keyDown(close, { key: 'Tab', shiftKey: true });
    expect(email).toHaveFocus();
    fireEvent.keyDown(email, { key: 'Tab' });
    expect(close).toHaveFocus();
    fireEvent.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(<ContactModal isOpen={false} onClose={onClose} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });

  it('dismisses on native cancellation or a backdrop click, ignoring content clicks', () => {
    const onClose = vi.fn();
    render(<ContactModal isOpen onClose={onClose} />);
    const dialog = screen.getByRole('dialog');
    fireEvent.click(screen.getByRole('heading'));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent(dialog, new Event('cancel'));
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.click(dialog);
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
