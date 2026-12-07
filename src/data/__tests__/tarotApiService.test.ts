import { fetchAllCards } from '../tarotApiService';
import { Suit, getKeywords, getReflection } from '../../domain/TarotCard';

const apiCard = (name: string) => ({
  name,
  upright: { keywords: ['change', 'cycles'], meaning: 'up', reflection: 'up?' },
  reversed: { keywords: ['setbacks'], meaning: 'rev', reflection: 'rev?' },
});

function mockFetch(names: string[]) {
  globalThis.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ count: names.length, cards: names.map(apiCard) }),
  }) as unknown as typeof fetch;
}

it('maps meanings, keywords and reflections by orientation', async () => {
  mockFetch(['Ace of Cups']);
  const [card] = await fetchAllCards();
  expect(card.suit).toBe(Suit.Cups);

  const upright = { card, isReversed: false, isRevealed: true };
  expect(getKeywords(upright)).toBe('Change, cycles');
  expect(getReflection(upright)).toBe('up?');

  const reversed = { ...upright, isReversed: true };
  expect(getKeywords(reversed)).toBe('Setbacks');
  expect(getReflection(reversed)).toBe('rev?');
});

it('renames cards to match the image map', async () => {
  mockFetch(['Wheel of Fortune']);
  const [card] = await fetchAllCards();
  expect(card.name).toBe('Wheel Of Fortune');
});

it('throws on an HTTP error', async () => {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 }) as unknown as typeof fetch;
  await expect(fetchAllCards()).rejects.toThrow('HTTP 500');
});
