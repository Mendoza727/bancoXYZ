import { BalanceCard } from "@/components/home/BalanceCard";
import { AppText } from "@/components/ui/AppText";
import { ScrollView, StyleSheet } from "react-native";
import { useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export function HomeScreen() {
    const { colors } = useTheme();

    return (
        <SafeAreaView edges={['top']} style={[styles.screen, { backgroundColor: colors.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <AppText variant="headlineSmall" style={styles.bold}>Hola</AppText>
                <BalanceCard />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    content: { paddingHorizontal: 20, paddingVertical: 16, gap: 16 },
    bold: { fontWeight: '700' },
});