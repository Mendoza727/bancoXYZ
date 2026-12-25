import { useState } from 'react';
import { router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Icon, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DataRow } from '@/components/transfers/DataRow';
import { TransferSending } from '@/components/transfers/TransferSending';
import { TransferSuccess } from '@/components/transfers/TransferSuccess';
import { AppButton } from '@/components/ui/AppButton';
import { AppIconButton } from '@/components/ui/AppIconButton';
import { AppText } from '@/components/ui/AppText';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import { HttpError } from '@/config/adapters/http/http-error';
import { biometrics } from '@/config/biometrics/biometrics';
import { formatLongDate, getTodayInBogota } from '@/config/helpers/date';
import { formatMoney, formatWholeMoney } from '@/config/helpers/format.money';
import { useBalance } from '@/hooks/balance/useBalance';
import { usePayee } from '@/hooks/payees/usePayee';
import { useCreateTransfer } from '@/hooks/transfers/useCreateTransfer';
import { useSession } from '@/providers/SessionProvider';

type Params = { amount: string; document: string; date: string; idempotencyKey: string };

export function ConfirmTransferScreen() {
  const { colors } = useTheme();
  const { document, date, idempotencyKey, ...params } = useLocalSearchParams<Params>();
  const amount = Number(params.amount); // los parámetros de una ruta siempre llegan como texto
  const isScheduled = date > getTodayInBogota();

  const { data: balance } = useBalance();
  const { payee } = usePayee(document);
  const { mutate, isPending, isSuccess, error } = useCreateTransfer();
  const { usesBiometrics } = useSession();
  const [isLeaving, setIsLeaving] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [identityFailed, setIdentityFailed] = useState(false);

  // enviando: "atrás" no hace nada. Ya enviada: va al inicio, no al formulario lleno
  const allowLeaving = usePreventRemove(!isLeaving && (isPending || isSuccess), () => {
    if (isSuccess) goHome();
  });

  function goHome() {
    setIsLeaving(true);
    allowLeaving();
    router.dismissTo('/home');
  }

  async function confirmIdentity() {
    if (!usesBiometrics) return true;

    setIsChecking(true);
    const isConfirmed = await biometrics.authenticate(`Confirma ${formatWholeMoney(amount)}`);
    setIsChecking(false);
    setIdentityFailed(!isConfirmed);
    return isConfirmed;
  }

  async function handleConfirm() {
    if (!balance || isChecking) return;
    if (!(await confirmIdentity())) return;
    mutate({ amount, currency: balance.currency, document, date, idempotencyKey });
  }

  if (!payee || !balance) {
    return (
      <SafeAreaView style={[styles.screen, styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator accessibilityLabel="Cargando" />
      </SafeAreaView>
    );
  }

  const isOffline = error instanceof HttpError && error.status === undefined;
  const requestError = isOffline
    ? 'No pudimos confirmar el envío. Puedes reintentar sin riesgo: no te cobraremos dos veces'
    : error?.message;
  const errorMessage = identityFailed
    ? 'No pudimos confirmar que eres tú. Intenta de nuevo'
    : requestError;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      {isPending ? (
        <TransferSending amount={amount} name={payee.name} />
      ) : isSuccess ? (
        <TransferSuccess amount={amount} name={payee.name} date={date} isScheduled={isScheduled} onDone={goHome} />
      ) : (
        <>
          <View style={styles.header}>
            <AppIconButton icon="arrow-left" accessibilityLabel="Volver" onPress={() => router.back()} />
            <AppText variant="titleMedium" style={styles.title}>Revisa antes de enviar</AppText>
            <AppButton mode="text" onPress={() => router.back()}>Editar</AppButton>
          </View>

          <ScrollView contentContainerStyle={styles.content}>
            <AppText style={styles.amount} numberOfLines={1} adjustsFontSizeToFit>{formatMoney(amount)}</AppText>
            <DataRow label="Para" value={payee.name} />
            <DataRow label="Documento" value={document} />
            <DataRow label="Fecha" value={isScheduled ? formatLongDate(date) : `Hoy, ${formatLongDate(date)}`} />
            {!isScheduled && <DataRow label="Saldo después" value={formatMoney(balance.amount - amount)} />}
          </ScrollView>

          <View style={styles.footer}>
            {errorMessage && <ErrorBanner message={errorMessage} />}
            {usesBiometrics && (
              <View style={styles.biometrics}>
                <Icon source="fingerprint" size={40} color={colors.primary} />
                <AppText>Confirma con tu huella o Face ID</AppText>
              </View>
            )}
            <AppButton disabled={isChecking} onPress={handleConfirm}>
              {isScheduled ? 'Agendar' : 'Transferir'} {formatWholeMoney(amount)}
            </AppButton>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  loading: { alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  title: { flex: 1, textAlign: 'center' },
  content: { padding: 20 },
  amount: { fontSize: 40, lineHeight: 48, fontWeight: '700', marginBottom: 24 },
  footer: { padding: 20, gap: 16 },
  biometrics: { alignItems: 'center', gap: 8 },
});