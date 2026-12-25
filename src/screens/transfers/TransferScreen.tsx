import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AmountInput } from '@/components/transfers/AmountInput';
import { PayeePicker } from '@/components/transfers/PayeePicker';
import { AppButton } from '@/components/ui/AppButton';
import { AppIconButton } from '@/components/ui/AppIconButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { getRecentPayees } from '@/config/helpers/payees';
import { useBalance } from '@/hooks/balance/useBalance';
import { useTransfers } from '@/hooks/transfers/useTransfers';
import { WhenPicker } from '@/components/transfers/WhenPicker';
import { usePayee } from '@/hooks/payees/usePayee';
import { randomUUID } from 'expo-crypto';
import { getTodayInBogota } from '@/config/helpers/date';


export function TransferScreen() {
    const { colors } = useTheme();
    const [amount, setAmount] = useState(0);
    const params = useLocalSearchParams<{ document?: string }>();
    const [document, setDocument] = useState(params.document ?? '');
    const [scheduledDate, setScheduledDate] = useState<string | null>(null);
    const [lastReview, setLastReview] = useState({ data: '', key: '' });
    const { data: balance } = useBalance();
    const { data: transfers = [] } = useTransfers();

    const payees = getRecentPayees(transfers);
    const { payee, notFound, failed, refetch } = usePayee(document.trim());
    const isKnown = transfers.some((transfer) => transfer.payee.document === payee?.document);
    const isOver = scheduledDate === null && balance !== undefined && amount > balance.amount;
    const canContinue = amount > 0 && !isOver && payee !== undefined && !notFound && !failed;

    function handleReview() {
        const date = scheduledDate ?? getTodayInBogota();
        const data = `${amount}|${document.trim()}|${date}`;
        // mismos datos = misma clave: volver atrás y confirmar otra vez no cobra dos veces
        const key = lastReview.data === data ? lastReview.key : randomUUID();

        setLastReview({ data, key });
        router.push({
            pathname: '/confirm-transfer',
            params: { amount, document: document.trim(), date, idempotencyKey: key },
        });
    }

    return (
        <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
            <KeyboardAvoidingView behavior="padding" style={styles.screen}>
                <View style={styles.header}>
                    <AppIconButton icon="arrow-left" accessibilityLabel="Volver" onPress={() => router.back()} />
                    <AppText variant="headlineSmall" style={styles.bold}>Transferir</AppText>
                </View>

                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                    <AmountInput value={amount} onChange={setAmount} balance={balance?.amount} isOver={isOver} />

                    {payees.length > 0 && (
                        <PayeePicker payees={payees} selected={document} onSelect={setDocument} />
                    )}

                    <AppInput
                        label="Documento del destinatario"
                        value={document}
                        onChangeText={setDocument}
                        keyboardType="number-pad"
                        maxLength={20}
                        errorMessage={notFound ? 'No tienes un contacto con ese documento. Revísalo' : undefined}
                    />

                    {payee && (
                        <View style={styles.known}>
                            <Icon source="check-circle-outline" size={20} color={colors.primary} />
                            <AppText style={{ color: colors.primary }}>
                                {isKnown ? `${payee.name}. Ya le has transferido` : payee.name}
                            </AppText>
                        </View>
                    )}

                    {failed && (
                        <View>
                            <AppText>No pudimos verificar el destinatario</AppText>
                            <AppButton mode="text" onPress={() => refetch()}>Reintentar</AppButton>
                        </View>
                    )}

                    <WhenPicker value={scheduledDate} onChange={setScheduledDate} />
                </ScrollView>

                <AppButton disabled={!canContinue} style={styles.submit} onPress={handleReview}>
                    Revisar transferencia
                </AppButton>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
    bold: { fontWeight: '700' },
    content: { padding: 20, gap: 24 },
    known: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    submit: { marginHorizontal: 20, marginVertical: 16 },
});