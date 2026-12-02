import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { spacing, fontSizes } from '../../theme';
import type { EntourageInfo } from '../../types/wedding';

interface EntourageGroupProps {
  title: string;
  names: string[];
}

function EntourageGroup({ title, names }: EntourageGroupProps) {
  const theme = useTheme();
  if (names.length === 0) return null;
  return (
    <View style={styles.group}>
      <Text style={[styles.groupTitle, { color: theme.colors.ink }]}>{title}</Text>
      {names.map((name) => (
        <Text key={name} style={[styles.name, { color: theme.colors.inkMuted }]}>
          {name}
        </Text>
      ))}
    </View>
  );
}

export default function Entourage({ entourage }: { entourage: EntourageInfo }) {
  return (
    <View style={styles.container}>
      <EntourageGroup title="Parents of the Groom" names={entourage.parentsOfGroom} />
      <EntourageGroup title="Parents of the Bride" names={entourage.parentsOfBride} />
      <EntourageGroup title="Principal Sponsors" names={entourage.principalSponsors} />
      {entourage.bestMan ? <EntourageGroup title="Best Man" names={[entourage.bestMan]} /> : null}
      {entourage.maidOfHonor ? <EntourageGroup title="Maid of Honor" names={[entourage.maidOfHonor]} /> : null}
      <EntourageGroup title="Groomsmen" names={entourage.groomsmen} />
      <EntourageGroup title="Bridesmaids" names={entourage.bridesmaids} />
      <EntourageGroup title="Flower Girls" names={entourage.flowerGirls} />
      <EntourageGroup title="Item Bearers" names={entourage.itemBearers} />
      <EntourageGroup title="Candle Sponsors" names={entourage.candleSponsors} />
      <EntourageGroup title="Veil Sponsors" names={entourage.veilSponsors} />
      <EntourageGroup title="Cord Sponsors" names={entourage.cordSponsors} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
  },
  group: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  groupTitle: {
    fontSize: fontSizes.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: fontSizes.sm,
    textAlign: 'center',
  },
});
