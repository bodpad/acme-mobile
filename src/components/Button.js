import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../theme';

export default function Button({ title, subtitle, onPress, tone = 'default', children }) {
  const { colors, spacing, radius, typography } = useTheme();
  const styles = makeStyles(colors, spacing, radius);
  return (
    <Pressable style={styles.root} onPress={onPress}>
      {title ? <Text style={[typography.subtitle, { color: colors.text }]}>{title}</Text> : null}
      {subtitle ? <Text style={[typography.caption, { color: colors.muted }]}>{subtitle}</Text> : null}
      {children}
    </Pressable>
  );
}

function makeStyles(colors, spacing, radius) {
  return StyleSheet.create({
    root: {
      gap: spacing.xs,
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.sm,
      minHeight: 44,
    },
  });
}
