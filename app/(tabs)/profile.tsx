import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RADIUS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';
import { showAlert, showConfirm } from '../../utils/alert';

const PROFILE_STORAGE_KEY = '@brewnote_profile_v1';

interface UserProfile {
  name: string;
  email: string;
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Rienda Syifa',
  email: 'rienda@brewnote.id',
};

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
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [editVisible, setEditVisible] = useState(false);
  const [nameInput, setNameInput] = useState(DEFAULT_PROFILE.name);
  const [emailInput, setEmailInput] = useState(DEFAULT_PROFILE.email);

  useEffect(() => {
    AsyncStorage.getItem(PROFILE_STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const parsed = JSON.parse(raw) as UserProfile;
        if (parsed?.name && parsed?.email) {
          setProfile(parsed);
        }
      })
      .catch(() => {});
  }, []);

  const openEditModal = () => {
    setNameInput(profile.name);
    setEmailInput(profile.email);
    setEditVisible(true);
  };

  const handleSaveProfile = async () => {
    const cleanName = nameInput.trim();
    const cleanEmail = emailInput.trim();
    if (!cleanName) {
      showAlert('Nama wajib diisi', 'Masukkan nama pengguna terlebih dahulu.');
      return;
    }
    if (!cleanEmail) {
      showAlert('Email wajib diisi', 'Masukkan email pengguna terlebih dahulu.');
      return;
    }
    const nextProfile: UserProfile = { name: cleanName, email: cleanEmail };
    setProfile(nextProfile);
    setEditVisible(false);
    try {
      await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    } catch {
      // Ignore storage error
    }
  };

  const handleLogout = () => {
    showConfirm(
      'Keluar dari BrewNote',
      'Kembali ke halaman pembuka?',
      () => router.replace('/welcome'),
      'Keluar'
    );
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
            <Text style={styles.profileName} numberOfLines={1}>
              {profile.name}
            </Text>
            <Text style={styles.profileEmail} numberOfLines={1}>
              {profile.email}
            </Text>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.editProfileBtn,
              { opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={openEditModal}
            hitSlop={8}
          >
            <Ionicons name="create-outline" size={19} color="#342119" />
          </Pressable>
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

        {/* Logout Button */}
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

      {/* Edit Profile Modal */}
      <Modal
        visible={editVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Edit Profil</Text>
              <Pressable onPress={() => setEditVisible(false)} hitSlop={8}>
                <Ionicons name="close" size={22} color={colors.textSecondary} />
              </Pressable>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>Nama</Text>
              <TextInput
                value={nameInput}
                onChangeText={setNameInput}
                placeholder="Nama kamu"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>Email</Text>
              <TextInput
                value={emailInput}
                onChangeText={setEmailInput}
                placeholder="email@brewnote.id"
                placeholderTextColor={colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, { backgroundColor: colors.surfaceMuted }]}
                onPress={() => setEditVisible(false)}
              >
                <Text style={[styles.modalBtnText, { color: colors.text }]}>Batal</Text>
              </Pressable>
              <Pressable
                style={[styles.modalBtn, { backgroundColor: colors.primary }]}
                onPress={handleSaveProfile}
              >
                <Text style={[styles.modalBtnText, { color: '#FFFFFF' }]}>Simpan</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    gap: 14,
    minHeight: 118,
  },
  avatarCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F2E7D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  profileName: {
    fontSize: 21,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileEmail: {
    fontSize: 13,
    fontWeight: '500',
    color: '#F2E7D9',
  },
  editProfileBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F2E7D9',
    alignItems: 'center',
    justifyContent: 'center',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  modalBtn: {
    flex: 1,
    height: 46,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
