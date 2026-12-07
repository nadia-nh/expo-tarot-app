import { TarotCard, Suit, withRankAndSuit } from '../domain/TarotCard';

// Web needs the API to send Access-Control-Allow-Origin
const CARDS_URL = 'https://tarot-api.fly.dev/api/v1/cards/';

// The app waits for the deck on launch, so don't hang on a slow server
const TIMEOUT_MS = 8000;

interface ApiCardMeaning {
  keywords?: string[];
  meaning?: string;
  reflection?: string;
}

interface ApiCard {
  name: string;
  upright: ApiCardMeaning;
  reversed: ApiCardMeaning;
}

interface TarotApiResponse {
  count: number;
  cards: ApiCard[];
}

const NAME_ALIASES: Record<string, string> = {
  Fortitude: 'Strength',
  'The Last Judgment': 'Judgement',
  'Wheel of Fortune': 'Wheel Of Fortune',
};

function apiCardToDomain(apiCard: ApiCard): TarotCard {
  const name = NAME_ALIASES[apiCard.name] ?? apiCard.name;
  return withRankAndSuit({
    name,
    uprightMeaning: apiCard.upright.meaning ?? '',
    reversedMeaning: apiCard.reversed.meaning ?? '',
    uprightKeywords: apiCard.upright.keywords ?? [],
    reversedKeywords: apiCard.reversed.keywords ?? [],
    uprightReflection: apiCard.upright.reflection ?? '',
    reversedReflection: apiCard.reversed.reflection ?? '',
    suit: Suit.MajorArcana,
    rank: null,
  });
}

export async function fetchAllCards(): Promise<TarotCard[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(CARDS_URL, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data: TarotApiResponse = await response.json();
    return data.cards.map(apiCardToDomain);
  } finally {
    clearTimeout(timeout);
  }
}
