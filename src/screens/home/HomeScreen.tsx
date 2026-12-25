import { ScrollView, StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { BalanceCard } from "@/components/home/BalanceCard";
import { AppText } from "@/components/ui/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSession } from "@/providers/SessionProvider";
import { AppIconButton } from "@/components/ui/AppIconButton";
import { LatestTransfers } from "@/components/transfers/LatestTransfers";
import { SendAgain } from "@/components/transfers/SendAgain";

export function HomeScreen() {
    const { colors } = useTheme();
    const { userName, signOut } = useSession();
    const firstName = userName?.split(' ')[0];

    return (
        <SafeAreaView edges={['top']} style={[styles.screen, { backgroundColor: colors.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <AppText variant="headlineSmall" style={styles.bold}>
                        {firstName ? `Hola, ${firstName}` : 'Hola'}
                    </AppText>

                    <AppIconButton
                        icon="logout"
                        accessibilityLabel="Cerrar sesión"
                        onPress={signOut}
                    />
                </View>

                <BalanceCard />
                
                {/* atajo para enviar dinero a contactos que ya tienen una cuenta */}
                <SendAgain />
                <LatestTransfers />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    screen: { flex: 1 },
    content: { paddingHorizontal: 20, paddingVertical: 16, gap: 16 },
    bold: { fontWeight: '700' },
});