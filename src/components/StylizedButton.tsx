import { StyleSheet, ViewStyle } from 'react-native';
import { Button, useTheme } from 'react-native-paper';
import { fontFamilies } from '../theme/typography';

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  outlined?: boolean;
  style?: ViewStyle;
  icon?: string;
}

export default function StylizedButton({ label, onPress, disabled, outlined = true, style, icon }: Props) {
  const theme = useTheme();
  return (
    <Button
      mode={outlined ? 'outlined' : 'contained'}
      onPress={onPress}
      disabled={disabled}
      icon={icon}
      style={[styles.button, style]}
      labelStyle={{ fontFamily: fontFamilies.light, letterSpacing: 2 }}
      textColor={theme.colors.primary}
    >
      {label}
    </Button>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: 8 },
});
