import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { DrawnCard, getKeywords } from '../domain/TarotCard';
import { fontFamilies } from '../theme/typography';

interface Props {
  drawnCard: DrawnCard;
  // Set under a card to wrap to its width; omit beside a card to show them all
  width?: number;
}

export default function CardKeywords({ drawnCard, width }: Props) {
  const keywords = getKeywords(drawnCard);
  if (!keywords) return null;
  return (
    <Text style={[styles.keywords, { width }]} numberOfLines={width ? 3 : undefined}>
      {keywords}
    </Text>
  );
}

const styles = StyleSheet.create({
  keywords: {
    fontFamily: fontFamilies.light,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 4,
  },
});
