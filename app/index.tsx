
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/styles/commonStyles';
import { IconSymbol } from '@/components/IconSymbol';

export default function WelcomeScreen() {
  const router = useRouter();

  console.log('User viewing welcome screen');

  const handleStartAssessment = () => {
    console.log('User tapped Start Exit Assessment button');
    router.push('/assessment');
  };

  const successColor = colors.success;
  const warningColor = colors.warning;
  const dangerColor = colors.danger;
  const accentColor = colors.accent;
  const whiteColor = '#ffffff';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <IconSymbol
            ios_icon_name="chart.bar.fill"
            android_material_icon_name="assessment"
            size={64}
            color={colors.primary}
          />
          <Text style={styles.title}>Exit Ready</Text>
          <Text style={styles.subtitle}>Business Acquisition Readiness Assessment</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Is Your Business Ready to Sell?</Text>
          <Text style={styles.cardText}>
            Get a brutally honest assessment of how ready your business is for acquisition or sale.
          </Text>
          <Text style={styles.cardText}>
            This assessment analyzes your financial stability, operational maturity, legal compliance, and more.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>What You'll Get:</Text>
          <View style={styles.bulletPoint}>
            <IconSymbol
              ios_icon_name="checkmark.circle.fill"
              android_material_icon_name="check-circle"
              size={20}
              color={successColor}
            />
            <Text style={styles.bulletText}>Exit Readiness Score (0-100)</Text>
          </View>
          <View style={styles.bulletPoint}>
            <IconSymbol
              ios_icon_name="exclamationmark.triangle.fill"
              android_material_icon_name="warning"
              size={20}
              color={warningColor}
            />
            <Text style={styles.bulletText}>Risk Tier Assessment</Text>
          </View>
          <View style={styles.bulletPoint}>
            <IconSymbol
              ios_icon_name="chart.line.downtrend.xyaxis"
              android_material_icon_name="trending-down"
              size={20}
              color={dangerColor}
            />
            <Text style={styles.bulletText}>Estimated Valuation Haircut Range</Text>
          </View>
          <View style={styles.bulletPoint}>
            <IconSymbol
              ios_icon_name="flag.fill"
              android_material_icon_name="flag"
              size={20}
              color={dangerColor}
            />
            <Text style={styles.bulletText}>Top 5 Buyer Red Flags</Text>
          </View>
          <View style={styles.bulletPoint}>
            <IconSymbol
              ios_icon_name="wrench.and.screwdriver.fill"
              android_material_icon_name="build"
              size={20}
              color={accentColor}
            />
            <Text style={styles.bulletText}>Top 5 Fixes Ranked by Impact</Text>
          </View>
        </View>

        <View style={styles.disclaimerCard}>
          <Text style={styles.disclaimerTitle}>Important Disclaimer</Text>
          <Text style={styles.disclaimerText}>
            This app does not provide legal, financial, or investment advice. Results are for informational purposes only. Consult qualified professionals before making business decisions.
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleStartAssessment}>
          <Text style={styles.buttonText}>Start Exit Assessment</Text>
          <IconSymbol
            ios_icon_name="arrow.right"
            android_material_icon_name="arrow-forward"
            size={20}
            color={whiteColor}
          />
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Privacy-first • Offline-first • No account required</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 8,
  },
  bulletPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bulletText: {
    fontSize: 15,
    color: colors.text,
    marginLeft: 12,
    flex: 1,
  },
  disclaimerCard: {
    backgroundColor: colors.highlight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  disclaimerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  disclaimerText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginRight: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 8,
  },
  footerText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
