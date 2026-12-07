import { StyleSheet, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { DrawnCard, getReflection } from '../domain/TarotCard';
import { fontFamilies } from '../theme/typography';

export default function CardReflection({ drawnCard }: { drawnCard: DrawnCard }) {
  const theme = useTheme();
  const reflection = getReflection(drawnCard);
  if (!reflection) return null;
  return (
    <View style={[styles.box, { backgroundColor: theme.colors.surfaceVariant }]}>
      <Text style={[styles.header, { color: theme.colors.primary }]}>✦ Reflection</Text>
      <Text style={[styles.text, { color: theme.colors.onSurfaceVariant }]}>{reflection}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignSelf: 'stretch', borderRadius: 12, padding: 16, marginTop: 16 },
  header: { fontFamily: fontFamilies.bold, fontSize: 14, marginBottom: 8 },
  text: { fontFamily: fontFamilies.light, fontStyle: 'italic', fontSize: 14, lineHeight: 22 },
});
