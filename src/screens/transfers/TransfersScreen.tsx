import { SectionList, StyleSheet } from 'react-native';
import { ActivityIndicator, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TransferRow } from '@/components/transfers/TransferRow';
import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';
import { useTransfers } from '@/hooks/transfers/useTransfers';

export function TransfersScreen() {
    const { colors } = useTheme();
    const { data: transfers = [], isPending, isError, isRefetching, refetch } = useTransfers();

    const sections = [
        { title: 'Agendadas', data: transfers.filter(({ status }) => status === 'scheduled') },
        { title: 'Enviadas', data: transfers.filter(({ status }) => status === 'sent') },
    ].filter(({ data }) => data.length > 0);

    return (
        <SafeAreaView edges={['top']} style={[styles.screen, { backgroundColor: colors.background }]}>
            <SectionList
                sections={sections}
                keyExtractor={({ payee, date, amount }, index) => `${payee.document}-${date}-${amount}-${index}`}
                renderItem={({ item }) => <TransferRow transfer={item} />}
                renderSectionHeader={({ section }) => <AppText variant="titleMedium">{section.title}</AppText>}
                stickySectionHeadersEnabled={false}
                refreshing={isRefetching}
                onRefresh={refetch}
                contentContainerStyle={styles.content}
                ListHeaderComponent={<AppText variant="headlineSmall" style={styles.bold}>Transferencias</AppText>}
                ListEmptyComponent={
                    isPending ? (
                        <ActivityIndicator accessibilityLabel="Cargando transferencias" />
                    ) : isError ? (
                        <AppButton mode="text" onPress={() => refetch()}>No pudimos cargarlas. Reintentar</AppButton>
                    ) : (
                        <AppText>Aún no tienes transferencias</AppText>
                    )
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    content: { padding: 20, gap: 20 },
    bold: { fontWeight: '700' },
});