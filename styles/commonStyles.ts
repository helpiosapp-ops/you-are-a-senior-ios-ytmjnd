
import { StyleSheet, ViewStyle, TextStyle } from 'react-native';

// Exit Ready - Professional, financial-grade color scheme
export const colors = {
  primary: '#1e3a5f',      // Deep navy blue - serious, trustworthy
  secondary: '#2c5282',    // Medium blue
  accent: '#4a90e2',       // Bright blue for highlights
  background: '#f8f9fa',   // Light neutral background
  backgroundAlt: '#ffffff', // Pure white for cards
  text: '#1a202c',         // Dark charcoal for text
  textSecondary: '#4a5568', // Medium gray for secondary text
  card: '#ffffff',         // White cards
  border: '#e2e8f0',       // Light gray borders
  success: '#48bb78',      // Green for positive indicators
  warning: '#ed8936',      // Orange for warnings
  danger: '#f56565',       // Red for critical issues
  highlight: '#edf2f7',    // Very light gray for highlights
};

export const buttonStyles = StyleSheet.create({
  instructionsButton: {
    backgroundColor: colors.primary,
    alignSelf: 'center',
    width: '100%',
  },
  backButton: {
    backgroundColor: colors.backgroundAlt,
    alignSelf: 'center',
    width: '100%',
  },
});

export const commonStyles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.background,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 800,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    color: colors.text,
    marginBottom: 10
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 8,
    lineHeight: 24,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: colors.backgroundAlt,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 8,
    width: '100%',
    boxShadow: '0px 2px 3px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  icon: {
    width: 60,
    height: 60,
    tintColor: "white",
  },
});
