import Colors from '@/constants/colors';
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  icon: any;
  title: string;
  subtitle: string;
  badge?: string;
  largeBadge?: boolean;
  rightIcon?: any;
  buttonText: string;
  buttonType: 'primary' | 'secondary' | 'mock' | 'hub';
};

export default function ActionCard({
  icon,
  title,
  subtitle,
  badge,
  largeBadge,
  rightIcon,
  buttonText,
  buttonType,
}: Props) {
  const isPrimary = buttonType === 'primary';
  const isMock = buttonType === 'mock';
  const isHub = buttonType === 'hub';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Feather name={icon} size={22} color={Colors.primary} />

        {badge && (
          <View style={[styles.badge, largeBadge && styles.largeBadge]}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}

        {rightIcon && (
          <Feather name={rightIcon} size={22} color="green" />
        )}
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      <TouchableOpacity
        activeOpacity={0.85}
        style={[
          styles.buttonBase,
          isPrimary && styles.primaryButton,
          isMock && styles.mockButton,
          isHub && styles.hubButton,
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            isPrimary && styles.primaryText,
            isMock && styles.mockText,
            isHub && styles.hubText,
          ]}
        >
          {buttonText}
        </Text>

        <Feather
          name="chevron-right"
          size={18}
          color={
            isPrimary
              ? '#fff'
              : isMock
              ? '#e6e6eb'
              : '#62cada'
          }
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 12,
  },

  subtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 6,
  },

  badge: {
    backgroundColor: '#EEE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  largeBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },

  badgeText: {
    fontWeight: '700',
    fontSize: 13,
  },

  buttonBase: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
    borderRadius: 12,
  },

  primaryButton: {
    height: 48,
    width: '100%',
    backgroundColor: Colors.primary,
  },

  primaryText: {
    color: '#fff',
  },

  mockButton: {
    height: 44,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#f8f9fa',
    paddingHorizontal: 70,
    alignSelf: 'flex-start',
  },

  mockText: {
    color: '#010105',
    fontWeight: '600',
  },

  hubButton: {
    height: 40,
    backgroundColor: '#ECFEFF',
    paddingHorizontal: 110,
    borderWidth: 1,
    borderColor: '#f6fcfb',
    alignSelf: 'flex-start',
  },

  hubText: {
    color: '#0891B2',
    fontWeight: '600',
  },

  buttonText: {
    fontSize: 14,
  },
});
