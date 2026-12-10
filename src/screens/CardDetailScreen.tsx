import { useLayoutEffect } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Text, useTheme, MD3Theme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { fontFamilies } from '../theme/typography';
import { useTarotStore } from '../store/tarotStore';
import { DrawnCard, getMeaning } from '../domain/TarotCard';
import CardImage from '../components/CardImage';
import CardMeaning from '../components/CardMeaning';
import CardReflection from '../components/CardReflection';
import { WIDE_BREAKPOINT } from '../theme/layout';

export default function CardDetailScreen() {
  const theme = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_BREAKPOINT;
  const { selectedCard } = useTarotStore();

  useLayoutEffect(() => {
    if (selectedCard) {
      navigation.setOptions({
        title: selectedCard.isReversed
          ? `${selectedCard.card.name} (Rev.)`
          : selectedCard.card.name,
      });
    }
  }, [selectedCard, navigation]);

  if (!selectedCard) {
    return (
      <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.onBackground }}>No card selected.</Text>
      </View>
    );
  }

  const meaning = getMeaning(selectedCard);
  // Side padding grows with the screen so wide layouts do not stretch edge to edge
  const sidePadding = wide ? Math.min(160, Math.round(width * 0.1)) : 32;
  const imageWidth = wide ? Math.min(220, width * 0.35) : Math.min(240, width - 2 * sidePadding);

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={[wide ? styles.wide : styles.narrow, { paddingHorizontal: sidePadding }]}
    >
      <CardImage
        cardName={selectedCard.card.name}
        isRevealed
        isReversed={selectedCard.isReversed}
        size={imageWidth}
      />
      <View style={wide ? styles.wideText : styles.narrowText}>
        <MeaningSection selectedCard={selectedCard} meaning={meaning} theme={theme} />
      </View>
    </ScrollView>
  );
}

function MeaningSection({
  selectedCard,
  meaning,
  theme,
}: {
  selectedCard: DrawnCard;
  meaning: string;
  theme: MD3Theme;
}) {
  return (
    <>
      <Text
        style={[
          styles.cardName,
          { color: theme.colors.onBackground, fontFamily: fontFamilies.bold },
        ]}
      >
        {selectedCard.card.name}
        {selectedCard.isReversed ? ' (Reversed)' : ''}
      </Text>
      <Text style={[styles.suitLabel, { color: theme.colors.primary }]}>
        {selectedCard.card.suit}
      </Text>
      <CardMeaning meaning={meaning} />
      <CardReflection drawnCard={selectedCard} />
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  narrow: { alignItems: 'center', paddingVertical: 24, gap: 24 },
  wide: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 24, gap: 32 },
  narrowText: { alignSelf: 'stretch', alignItems: 'center' },
  wideText: { flex: 1, alignItems: 'center' },
  cardName: { fontSize: 22, letterSpacing: 2, textAlign: 'center', marginBottom: 4 },
  suitLabel: { fontSize: 13, letterSpacing: 2, opacity: 0.7, marginBottom: 12, textAlign: 'center' },
});
