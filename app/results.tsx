
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/styles/commonStyles';
import { IconSymbol } from '@/components/IconSymbol';
import { AssessmentResult } from '@/types/assessment';

export default function ResultsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const result: AssessmentResult = params.result ? JSON.parse(params.result as string) : null;

  if (!result) {
    console.log('No results found, redirecting to home');
    router.replace('/');
    return null;
  }

  console.log('Displaying results - Score:', result.overallScore);
  console.log('Top Red Flags count:', result.topRedFlags?.length || 0);
  console.log('Top Fixes count:', result.topFixes?.length || 0);

  const handleStartOver = () => {
    console.log('User tapped Start Over button');
    router.replace('/');
  };

  const getRiskColor = () => {
    if (result.riskTier === 'Low Risk') return colors.success;
    if (result.riskTier === 'Moderate Risk') return colors.warning;
    return colors.danger;
  };

  const getSeverityColor = (severity: string) => {
    if (severity === 'critical') return colors.danger;
    if (severity === 'high') return colors.warning;
    return colors.textSecondary;
  };

  const getImpactColor = (impact: string) => {
    if (impact === 'high') return colors.success;
    if (impact === 'medium') return colors.accent;
    return colors.textSecondary;
  };

  const scoreText = result.overallScore.toString();
  const riskTierText = result.riskTier;
  const haircutRangeText = `${result.valuationHaircutMin}-${result.valuationHaircutMax}%`;
  const dangerColorValue = colors.danger;
  const accentColorValue = colors.accent;
  const primaryColorValue = colors.primary;
  const textSecondaryColorValue = colors.textSecondary;
  const successColorValue = colors.success;

  const hasRedFlags = result.topRedFlags && result.topRedFlags.length > 0;
  const hasFixes = result.topFixes && result.topFixes.length > 0;
  const hasSectionScores = result.sectionScores && result.sectionScores.length > 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <IconSymbol
            ios_icon_name="chart.bar.fill"
            android_material_icon_name="assessment"
            size={48}
            color={primaryColorValue}
          />
          <Text style={styles.title}>Exit Readiness Report</Text>
        </View>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Exit Readiness Score</Text>
          <Text style={styles.scoreValue}>{scoreText}</Text>
          <Text style={styles.scoreOutOf}>out of 100</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Risk Tier</Text>
            <View style={[styles.riskBadge, { backgroundColor: getRiskColor() }]}>
              <Text style={styles.riskBadgeText}>{riskTierText}</Text>
            </View>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Valuation Haircut Range</Text>
            <Text style={styles.cardValue}>{haircutRangeText}</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <IconSymbol
            ios_icon_name="flag.fill"
            android_material_icon_name="flag"
            size={24}
            color={dangerColorValue}
          />
          <Text style={styles.sectionTitle}>Top Buyer Red Flags</Text>
        </View>

        {hasRedFlags ? (
          <>
            {result.topRedFlags.map((flag, index) => {
              const flagKey = `flag-${index}`;
              const severityColor = getSeverityColor(flag.severity);
              const severityText = flag.severity.toUpperCase();
              
              return (
                <View key={flagKey} style={styles.card}>
                  <View style={styles.flagHeader}>
                    <Text style={styles.flagTitle}>{flag.title}</Text>
                    <View style={[styles.severityBadge, { backgroundColor: severityColor }]}>
                      <Text style={styles.severityBadgeText}>{severityText}</Text>
                    </View>
                  </View>
                  <Text style={styles.flagDescription}>{flag.description}</Text>
                </View>
              );
            })}
          </>
        ) : (
          <View style={styles.emptyCard}>
            <IconSymbol
              ios_icon_name="checkmark.circle.fill"
              android_material_icon_name="check-circle"
              size={48}
              color={successColorValue}
            />
            <Text style={styles.emptyTitle}>Excellent Work!</Text>
            <Text style={styles.emptyDescription}>
              No significant red flags identified based on your assessment. Your business shows strong acquisition readiness in key areas that matter to buyers.
            </Text>
          </View>
        )}

        <View style={styles.sectionHeader}>
          <IconSymbol
            ios_icon_name="wrench.and.screwdriver.fill"
            android_material_icon_name="build"
            size={24}
            color={accentColorValue}
          />
          <Text style={styles.sectionTitle}>Top Fixes (Ranked by Impact)</Text>
        </View>

        {hasFixes ? (
          <>
            {result.topFixes.map((fix, index) => {
              const fixKey = `fix-${index}`;
              const impactColor = getImpactColor(fix.impact);
              const impactText = `${fix.impact.toUpperCase()} IMPACT`;
              
              return (
                <View key={fixKey} style={styles.card}>
                  <View style={styles.fixHeader}>
                    <Text style={styles.fixTitle}>{fix.title}</Text>
                    <View style={[styles.impactBadge, { backgroundColor: impactColor }]}>
                      <Text style={styles.impactBadgeText}>{impactText}</Text>
                    </View>
                  </View>
                  <Text style={styles.fixDescription}>{fix.description}</Text>
                  <View style={styles.timeframeContainer}>
                    <IconSymbol
                      ios_icon_name="clock"
                      android_material_icon_name="schedule"
                      size={16}
                      color={textSecondaryColorValue}
                    />
                    <Text style={styles.timeframeText}>{fix.timeframe}</Text>
                  </View>
                </View>
              );
            })}
          </>
        ) : (
          <View style={styles.emptyCard}>
            <IconSymbol
              ios_icon_name="star.fill"
              android_material_icon_name="star"
              size={48}
              color={successColorValue}
            />
            <Text style={styles.emptyTitle}>Outstanding Performance!</Text>
            <Text style={styles.emptyDescription}>
              Your business is performing exceptionally well across all key areas. No major improvements needed at this time.
            </Text>
          </View>
        )}

        {hasSectionScores && (
          <>
            <View style={styles.sectionHeader}>
              <IconSymbol
                ios_icon_name="chart.pie.fill"
                android_material_icon_name="pie-chart"
                size={24}
                color={primaryColorValue}
              />
              <Text style={styles.sectionTitle}>Section Breakdown</Text>
            </View>

            {result.sectionScores.map((section, index) => {
              const sectionKey = `section-${index}`;
              const sectionScoreText = section.score.toString();
              const sectionPercentage = section.score;
              
              return (
                <View key={sectionKey} style={styles.card}>
                  <View style={styles.sectionRow}>
                    <Text style={styles.sectionName}>{section.section}</Text>
                    <Text style={styles.sectionScore}>{sectionScoreText}</Text>
                  </View>
                  <View style={styles.sectionProgressBar}>
                    <View style={[styles.sectionProgressFill, { width: `${sectionPercentage}%` }]} />
                  </View>
                </View>
              );
            })}
          </>
        )}

        <View style={styles.disclaimerCard}>
          <Text style={styles.disclaimerTitle}>Disclaimer</Text>
          <Text style={styles.disclaimerText}>
            This assessment does not constitute legal, financial, or investment advice. Results are for informational purposes only. Consult qualified professionals before making business decisions.
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleStartOver}>
          <Text style={styles.buttonText}>Start New Assessment</Text>
        </TouchableOpacity>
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
    marginBottom: 24,
    marginTop: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    marginTop: 12,
  },
  scoreCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 72,
    fontWeight: '800',
    color: '#ffffff',
  },
  scoreOutOf: {
    fontSize: 18,
    color: '#ffffff',
    opacity: 0.9,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardLabel: {
    fontSize: 15,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  cardValue: {
    fontSize: 18,
    color: colors.text,
    fontWeight: '700',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  riskBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginLeft: 12,
  },
  flagHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  flagTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    marginRight: 8,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  severityBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
  },
  flagDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  fixHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  fixTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    marginRight: 8,
  },
  impactBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  impactBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
  },
  fixDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 8,
  },
  timeframeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeframeText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 32,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
    textAlign: 'center',
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionName: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  sectionScore: {
    fontSize: 18,
    color: colors.text,
    fontWeight: '700',
  },
  sectionProgressBar: {
    height: 6,
    backgroundColor: colors.highlight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  sectionProgressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 3,
  },
  disclaimerCard: {
    backgroundColor: colors.highlight,
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    marginBottom: 20,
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
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
});
