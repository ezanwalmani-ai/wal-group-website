// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { GeminiChatbot } from '../src/components/GeminiChatbot';
import { BookingProvider } from '../src/context/BookingContext';
import { BehaviorProvider } from '../src/context/BehaviorContext';
import { ThemeProvider } from '../src/context/ThemeContext';
import { buildWalGroupSystemInstruction } from '../src/server/walKnowledgeBase';

describe('Wal Group Knowledge Base & GeminiChatbot', () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  beforeEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it('trains the Gemini system instruction with full Wal Group website knowledge', () => {
    const prompt = buildWalGroupSystemInstruction({
      currentPage: '/website-design-development',
      pagesVisited: ['/', '/website-design-development']
    });

    expect(prompt).toContain('The Wal Group');
    expect(prompt).toContain('+91 9481078663');
    expect(prompt).toContain('thewalgroupinfo@gmail.com');
    expect(prompt).toContain('Indiranagar');
    expect(prompt).toContain('Sheridan, Wyoming');
    expect(prompt).toContain('$399');
    expect(prompt).toContain('$699');
    expect(prompt).toContain('$999');
    expect(prompt).toContain('$1,499+');
    expect(prompt).toContain('Amazon DSP');
    expect(prompt).toContain('12-Step Proof of Delivery (POD)');
    expect(prompt).toContain('/website-design-development');
  });

  it('opens multi-turn chat, maintains conversation history, and renders real Gemini replies', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          response: 'Our Starter Website package is **$399** (1–5 pages). Would you like a quote?',
          shouldSuggestBooking: true
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          response: 'Year 1 hosting is free, and Year 2 hosting is $120/year.',
          shouldSuggestBooking: false
        })
      });

    vi.stubGlobal('fetch', fetchMock);
    const navigateMock = vi.fn();

    render(
      <ThemeProvider>
        <BehaviorProvider>
          <BookingProvider>
            <GeminiChatbot currentPath="/website-design-development" navigate={navigateMock} />
          </BookingProvider>
        </BehaviorProvider>
      </ThemeProvider>
    );

    const toggleBtn = screen.getByRole('button', { name: /Open Wal Group AI Consultant/i });
    fireEvent.click(toggleBtn);

    expect(screen.getByText('Wal Group AI Consultant')).toBeTruthy();
    expect(screen.getByText('Website design packages & pricing?')).toBeTruthy();

    // Turn 1 via starter chip
    fireEvent.click(screen.getByText('Website design packages & pricing?'));

    await waitFor(() => {
      expect(screen.getByText('$399')).toBeTruthy();
      expect(screen.getByText('Book Discovery Call')).toBeTruthy();
    });

    // Turn 2 via input composer
    const input = screen.getByLabelText('Ask Wal Group AI Consultant');
    fireEvent.change(input, { target: { value: 'What about Year 2 hosting?' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await waitFor(() => {
      expect(screen.getByText(/Year 1 hosting is free/)).toBeTruthy();
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const secondCallBody = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(secondCallBody.history).toEqual([
      { sender: 'user', text: 'Website design packages & pricing?' },
      { sender: 'assistant', text: 'Our Starter Website package is **$399** (1–5 pages). Would you like a quote?' }
    ]);
    expect(secondCallBody.message).toBe('What about Year 2 hosting?');
  });

  it('surfaces real API errors with a retry button instead of masking failures', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: async () => ({
        success: false,
        message: 'Gemini API key is not configured on the server.'
      })
    });

    vi.stubGlobal('fetch', fetchMock);

    render(
      <ThemeProvider>
        <BehaviorProvider>
          <BookingProvider>
            <GeminiChatbot currentPath="/" navigate={vi.fn()} />
          </BookingProvider>
        </BehaviorProvider>
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Open Wal Group AI Consultant/i }));

    const input = screen.getByLabelText('Ask Wal Group AI Consultant');
    fireEvent.change(input, { target: { value: 'Tell me about DSP dispatch' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(alert.textContent).toContain('Gemini API key is not configured on the server.');
      expect(screen.getByRole('button', { name: 'Retry' })).toBeTruthy();
    });
  });
});
