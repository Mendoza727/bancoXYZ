import { useState } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FilterSheet } from '@/components/transfers/FilterSheet';
import { TransferRow } from '@/components/transfers/TransferRow';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { countSheetFilters, EMPTY_FILTERS, filterTransfers } from '@/config/helpers/transfer.filters';
import { useTransfers } from '@/hooks/transfers/useTransfers';

export function TransfersScreen() {
    const { colors } = useTheme();
    const { data: transfers = [], isPending, isError, isRefetching, refetch } = useTransfers();

    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const filtered = filterTransfers(transfers, filters);
    const activeCount = countSheetFilters(filters);

    const sections = [
        { title: 'Agendadas', data: filtered.filter(({ status }) => status === 'scheduled') },
        { title: 'Enviadas', data: filtered.filter(({ status }) => status === 'sent') },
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
                keyboardShouldPersistTaps="handled"
                ListHeaderComponent={
                    <View style={styles.header}>
                        <AppText variant="headlineSmall" style={styles.bold}>Transferencias</AppText>
                        <AppInput
                            label="Buscar por nombre"
                            value={filters.name}
                            onChangeText={(name) => setFilters({ ...filters, name })}
                            left={<TextInput.Icon icon="magnify" />}
                            autoCorrect={false}
                        />
                        <AppButton
                            mode={activeCount > 0 ? 'contained' : 'outlined'}
                            buttonColor={activeCount > 0 ? colors.primaryContainer : undefined}
                            textColor={colors.primary}
                            icon="tune-variant"
                            style={styles.filterButton}
                            onPress={() => setIsSheetOpen(true)}
                        >
                            {activeCount > 0 ? `Filtrar (${activeCount})` : 'Filtrar'}
                        </AppButton>
                    </View>
                }
                ListEmptyComponent={
                    isPending ? (
                        <ActivityIndicator accessibilityLabel="Cargando transferencias" />
                    ) : isError ? (
                        <AppButton mode="text" onPress={() => refetch()}>No pudimos cargarlas. Reintentar</AppButton>
                    ) : transfers.length > 0 ? (
                        <View>
                            <AppText>No encontramos transferencias con esos filtros</AppText>
                            <AppButton mode="text" onPress={() => setFilters(EMPTY_FILTERS)}>Limpiar filtros</AppButton>
                        </View>
                    ) : (
                        <AppText>Aún no tienes transferencias</AppText>
                    )
                }
            />

            {isSheetOpen && (
                <FilterSheet
                    transfers={transfers}
                    filters={filters}
                    onApply={(newFilters) => {
                        setFilters(newFilters);
                        setIsSheetOpen(false);
                    }}
                    onClose={() => setIsSheetOpen(false)}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    content: { padding: 20, gap: 20 },
    bold: { fontWeight: '700' },
    header: { gap: 16 },
    filterButton: { alignSelf: 'flex-start' },
});