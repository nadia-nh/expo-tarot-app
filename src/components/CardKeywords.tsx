import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { DrawnCard, getKeywords } from '../domain/TarotCard';
import { fontFamilies } from '../theme/typography';

interface Props {
  drawnCard: DrawnCard;
  width: number;
}

export default function CardKeywords({ drawnCard, width }: Props) {
  const keywords = getKeywords(drawnCard);
  if (!keywords) return null;
  return (
    <Text style={[styles.keywords, { width }]} numberOfLines={3}>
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
