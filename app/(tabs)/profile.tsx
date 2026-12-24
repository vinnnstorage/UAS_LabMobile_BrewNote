import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RADIUS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

interface MenuItem {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: '/stats' | '/notes' | '/settings';
}

const PROFILE_MENUS: MenuItem[] = [
  {
    title: 'Statistik',
    subtitle: 'Aktivitas minggu ini',
    icon: 'bar-chart-outline',
    route: '/stats',
  },
  {
    title: 'Catatan pribadi',
    subtitle: 'Ide dan evaluasi seduhan',
    icon: 'document-text-outline',
    route: '/notes',
  },
  {
    title: 'Pengaturan',
    subtitle: 'Tampilan aplikasi',
    icon: 'settings-outline',
    route: '/settings',
  },
];

export default function ProfilScreen() {
  const { colors } = useTheme();

  const handleLogout = () => {
    Alert.alert('Keluar dari BrewNote', 'Kembali ke halaman pembuka?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: () => router.replace('/welcome'),
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.headerTitle, { color: colors.text }]}>Profil</Text>

        {/* User Profile Card (Dark Espresso Panel) */}
        <View style={[styles.profileCard, { backgroundColor: colors.primaryDark }]}>
          <View style={styles.avatarCircle}>
            <Ionicons name="cafe" size={26} color="#342119" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Rienda Syifa</Text>
            <Text style={styles.profileEmail}>rienda@brewnote.id</Text>
          </View>
        </View>

        {/* Navigation Menu Cards */}
        <View style={styles.menuList}>
          {PROFILE_MENUS.map((item) => (
            <Pressable
              key={item.title}
              style={({ pressed }) => [
                styles.menuCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
              onPress={() => router.push(item.route)}
            >
              <View style={[styles.menuIconBox, { backgroundColor: colors.surfaceMuted }]}>
                <Ionicons name={item.icon} size={20} color={colors.primary} />
              </View>
              <View style={styles.menuTextBlock}>
                <Text style={[styles.menuTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>
                  {item.subtitle}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.primary} />
            </Pressable>
          ))}
        </View>

        {/* Preview Splash Shortcut (helpful for demo) */}
        <Pressable
          style={({ pressed }) => [
            styles.logoutButton,
            { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={18} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>Keluar</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
  },
  profileCard: {
    borderRadius: RADIUS.lg,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    minHeight: 118,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F2E7D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileEmail: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F2E7D9',
  },
  menuList: {
    gap: 12,
    marginTop: 6,
  },
  menuCard: {
    borderRadius: 15,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  menuIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextBlock: {
    flex: 1,
    gap: 3,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: 13,
    fontWeight: '500',
  },
  logoutButton: {
    marginTop: SPACING.md,
    height: 52,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
