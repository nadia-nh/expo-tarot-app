import { getCardLayout } from '../layout';

it('stacks a card of at most 220 on a narrow screen', () => {
  expect(getCardLayout(375, 812)).toEqual({ wide: false, cardWidth: 220, rowWidth: 220 });
});

it('switches to the wide layout by width, not orientation', () => {
  expect(getCardLayout(600, 900).wide).toBe(true);
  expect(getCardLayout(599, 400).wide).toBe(false);
});

it('keeps the card within the screen height when wide and short', () => {
  const { cardWidth } = getCardLayout(812, 375);
  expect(cardWidth * 1.75).toBeLessThanOrEqual(375 - 140 + 1);
});

it('caps the row width on a large screen', () => {
  expect(getCardLayout(1600, 1000).rowWidth).toBe(720);
});
