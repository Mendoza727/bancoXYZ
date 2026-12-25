import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { PayeePicker } from '@/components/transfers/PayeePicker';
import { AppText } from '@/components/ui/AppText';
import { getRecentPayees } from '@/config/helpers/payees';
import { useTransfers } from '@/hooks/transfers/useTransfers';

export function SendAgain() {
  const { data: transfers = [] } = useTransfers();
  const payees = getRecentPayees(transfers);

  // sin envíos anteriores no hay a quién repetir
  if (payees.length === 0) return null;

  return (
    <View style={styles.section}>
      <AppText variant="titleMedium">Enviar de nuevo</AppText>
      <PayeePicker
        payees={payees}
        selected=""
        onSelect={(document) => router.push({ pathname: '/transfer', params: { document } })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 16 },
});