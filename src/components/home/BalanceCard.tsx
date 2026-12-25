import { useBalance } from "@/hooks/balance/useBalance";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { AppText } from "@/components/ui/AppText";
import { AppIconButton } from "@/components/ui/AppIconButton";
import { formatMoney } from "@/config/helpers/format.money";
import { AppButton } from "@/components/ui/AppButton";
import { router } from "expo-router";

export function BalanceCard() {
  const { colors } = useTheme();
  const [hidden, setHidden] = useState(false);
  const { data, isPending, refetch } = useBalance();
  const textColor = { color: colors.inverseOnSurface };

  return (
    <View style={[styles.card, { backgroundColor: colors.inverseSurface }]}>
      <View style={styles.row}>
        <AppText variant="labelLarge" style={textColor}>Saldo disponible</AppText>
        <AppIconButton
          icon={hidden ? 'eye-off-outline' : 'eye-outline'}
          iconColor={colors.inverseOnSurface}
          accessibilityLabel={hidden ? 'Mostrar saldo' : 'Ocultar saldo'}
          onPress={() => setHidden(!hidden)}
        />
      </View>

      {isPending ? (
        <View style={styles.skeleton} accessibilityLabel="Cargando saldo" />
      ) : data ? (
        <AppText numberOfLines={1} adjustsFontSizeToFit style={[styles.amount, textColor]}>
          {hidden ? '• ••••••' : formatMoney(data.amount)}
          {!hidden && <AppText variant="labelLarge" style={textColor}> {data.currency}</AppText>}
        </AppText>
      ) : (
        <View>
          <AppText style={textColor}>No pudimos cargar tu saldo</AppText>
          <AppButton mode="text" textColor={colors.inversePrimary} onPress={() => refetch()}>
            Reintentar
          </AppButton>
        </View>
      )}

      <AppButton
        buttonColor={colors.inversePrimary}
        textColor={colors.onSurface}
        onPress={() => router.push('/transfer')}
      >
        Transferir
      </AppButton>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, padding: 20, gap: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  amount: { fontSize: 40, lineHeight: 48, fontWeight: '700' },
  skeleton: { width: 200, height: 48, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.12)' },
});