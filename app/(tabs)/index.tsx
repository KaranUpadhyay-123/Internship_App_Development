import ActionCard from '@/components/ActionCard';
import Colors from '@/constants/colors';
import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

export default function HomeScreen() {
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const closeMenus = () => {
    setShowMenu(false);
    setShowProfileMenu(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={closeMenus}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setShowMenu(!showMenu)}>
              <Feather name="menu" size={22} />
            </TouchableOpacity>

            <View style={styles.headerCenter}>
              <Image
                source={{
                  uri: 'https://cdn-icons-png.flaticon.com/512/8088/8088469.png',
                }}
                style={styles.logo}
              />
              <Text style={styles.headerTitle}>Career Co-pilot</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity>
                <Feather name="bell" size={20} />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setShowProfileMenu(!showProfileMenu)}>
                <Feather name="user" size={20} />
              </TouchableOpacity>
            </View>
          </View>

          {showMenu && (
            <View style={styles.menuCard}>
              <MenuItem icon="home" text="Dashboard" />
              <MenuItem icon="briefcase" text="Jobs" />
              <MenuItem icon="book" text="Learning Hub" />
              <MenuItem icon="settings" text="Settings" />
            </View>
          )}

          {showProfileMenu && (
            <View style={styles.profileMenu}>
              <MenuItem icon="user" text="My Profile" />
              <MenuItem icon="file-text" text="My Resume" />
              <MenuItem icon="bell" text="Notifications" />
              <MenuItem icon="log-out" text="Logout" danger />
            </View>
          )}

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.matchCard}>
              <Text style={styles.matchTitle}>
                Ready to upgrade your career, Saurabh?
              </Text>

              <Text style={styles.matchDesc}>
                Let&apos;s get you to the next level today.
              </Text>

              <Text style={styles.matchSubBold}>
                Match for Senior Developer
              </Text>

              <View style={styles.progressRow}>
                <View style={styles.progressContainer}>
                  <View style={styles.progressFill} />
                </View>
                <Text style={styles.matchPercent}>70%</Text>
              </View>

              <Text style={styles.goalText}>Goal: 100% Match</Text>
            </View>

            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Priority Actions</Text>
              <TouchableOpacity>
                <Text style={styles.viewAll}>View all</Text>
              </TouchableOpacity>
            </View>

            <ActionCard
              icon="alert-triangle"
              title="Skill Gap Analysis"
              subtitle="Your Python & System Design skills need attention to reach Senior Level."
              badge="3/5"
              buttonText="Analyze Gaps"
              buttonType="primary"
            />

            <ActionCard
              icon="mic"
              title="Interview Readiness"
              subtitle="Last mock interview score. Focus on behavioral questions."
              badge="B+"
              largeBadge
              buttonText="Start Mock Interview"
              buttonType="primary"
            />

            <ActionCard
              icon="send"
              title="Auto-Apply"
              subtitle="Applications sent today. Your daily limit is 15."
              badge="0"
              largeBadge
              buttonText="Go to Hub"
              buttonType="primary"
            />

            <ActionCard
              icon="file-text"
              title="Boost your Resume with ATS"
              subtitle="Optimize your resume to pass ATS systems and get noticed faster."
              rightIcon="check-circle"
              buttonText="Build ATS Resume"
              buttonType="primary"
            />
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

function MenuItem({
  icon,
  text,
  danger,
}: {
  icon: any;
  text: string;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <Feather name={icon} size={18} color={danger ? '#DC2626' : '#333'} />
      <Text style={[styles.menuText, danger && { color: '#DC2626' }]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#f6f7fb' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#fff',
    zIndex: 10,
  },

  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  headerRight: {
    flexDirection: 'row',
    gap: 16,
  },

  headerTitle: { fontSize: 16, fontWeight: '700' },
  logo: { width: 26, height: 26 },

  menuCard: {
    position: 'absolute',
    top: 64,
    left: 16,
    width: 180,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 8,
    elevation: 6,
    zIndex: 20,
  },

  profileMenu: {
    position: 'absolute',
    top: 64,
    right: 16,
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 8,
    elevation: 6,
    zIndex: 20,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  menuText: {
    fontSize: 14,
    fontWeight: '500',
  },

  matchCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 16,
  },

  matchTitle: { fontSize: 16, fontWeight: '700' },
  matchDesc: { fontSize: 13, color: '#555', marginTop: 6, marginBottom: 24 },
  matchSubBold: { fontSize: 14, fontWeight: '700', marginBottom: 8 },

  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  progressContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    overflow: 'hidden',
  },

  progressFill: {
    width: '70%',
    height: '100%',
    backgroundColor: Colors.primary,
  },

  matchPercent: { fontWeight: '700' },
  goalText: { marginTop: 6, textAlign: 'right', fontSize: 12, color: '#555' },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginVertical: 10,
  },

  sectionTitle: { fontSize: 15, fontWeight: '700' },
  viewAll: { fontSize: 13, color: Colors.primary },
});
