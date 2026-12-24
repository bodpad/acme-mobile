import { View, StyleSheet, Text } from 'react-native';
import { useTheme } from '../theme';

export default function Badge({ title, subtitle, onPress, tone = 'default', children }) {
  const { colors, spacing, radius, typography } = useTheme();
  const styles = makeStyles(colors, spacing, radius);
  return (
    <View style={styles.root}>
      {title ? <Text style={[typography.subtitle, { color: colors.text }]}>{title}</Text> : null}
      {subtitle ? <Text style={[typography.caption, { color: colors.muted }]}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

function makeStyles(colors, spacing, radius) {
  return StyleSheet.create({
    root: {
      padding: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.surface,
      alignItems: 'center',
      borderColor: colors.border,
      borderWidth: 1,
      justifyContent: 'center',
    },
  });
}
