import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../theme';

export default function ListRow({ title, subtitle, onPress, tone = 'default', children }) {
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
      paddingHorizontal: spacing.lg,
      borderRadius: radius.md,
      marginBottom: spacing.sm,
      paddingVertical: spacing.md,
      minHeight: 44,
      alignItems: 'center',
    },
  });
}
