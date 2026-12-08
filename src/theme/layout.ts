import { useWindowDimensions } from 'react-native';

// Matches Android's "medium width" window size class
export const WIDE_BREAKPOINT = 600;

const RAIL_WIDTH = 96;
const MAX_ROW_WIDTH = 720;
const MAX_CARD_WIDTH = 220;
const MIN_CARD_WIDTH = 90;
// Header plus padding around the card
const VERTICAL_CHROME = 140;

export function getCardLayout(width: number, height: number) {
  const wide = width >= WIDE_BREAKPOINT;
  if (!wide) {
    const cardWidth = Math.min(MAX_CARD_WIDTH, width - 32);
    return { wide, cardWidth, rowWidth: cardWidth };
  }
  const rowWidth = Math.min(MAX_ROW_WIDTH, width - RAIL_WIDTH - 32);
  // Also cap by height so the whole card is visible on a short, wide screen
  const fitsHeight = (height - VERTICAL_CHROME) / 1.75;
  const cardWidth = Math.round(Math.max(MIN_CARD_WIDTH, Math.min(rowWidth * 0.35, fitsHeight)));
  return { wide, cardWidth, rowWidth };
}

export function useCardLayout() {
  const { width, height } = useWindowDimensions();
  return getCardLayout(width, height);
}
