import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import BackgroundColor from './BackgroundColor';
import { useNavigation } from '@react-navigation/native';
import MagicMenuIndicator from './BottomTab';

// SVG icons as React components
import WalletIcon from '../assets/icons/wallet.svg';
import RankingIcon from '../assets/icons/ranking.svg';
import CallHistoryIcon from '../assets/icons/call-history.svg';
import CallLevelIcon from '../assets/icons/call-level.svg';
import FramesIcon from '../assets/icons/frames.svg';
import RulesIcon from '../assets/icons/rules.svg';
import WithdrawalIcon from '../assets/icons/widrawal.svg';
import HelpSupportIcon from '../assets/icons/help-support.svg';
import ApplyHostIcon from '../assets/icons/apply-host.svg';
import VerificationIcon from '../assets/icons/verification.svg';
import IdManageIcon from '../assets/icons/id-manage.svg';
import LanguageIcon from '../assets/icons/language.svg';
import BlocklistIcon from '../assets/icons/block-user.svg';
import SettingsIcon from '../assets/icons/settings.svg';
import LogoutIcon from '../assets/icons/logout-icon.svg';

import avatar from '../assets/avtar.jpg';

const renderIcon = (IconLike, size) => {
  try {
    const iconSize = size ?? 28;
    // If transformer not applied, imports can be numeric resource ids
    if (typeof IconLike === 'number') {
      return (
        <Image
          source={IconLike}
          style={{ width: iconSize, height: iconSize, resizeMode: 'contain' }}
        />
      );
    }
    // Some environments wrap component under .default
    const Comp = IconLike?.default ?? IconLike;
    if (typeof Comp === 'function') {
      return <Comp width={iconSize} height={iconSize} />;
    }
  } catch (e) {}
  return null;
};

const ActionItem = ({ IconComponent, label, onPress }) => (
  <TouchableOpacity style={styles.actionItem} activeOpacity={0.8} onPress={onPress}>
    {renderIcon(IconComponent, 28)}
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

const RowButton = ({ IconComponent, title, onPress }) => (
  <TouchableOpacity style={styles.rowButton} activeOpacity={0.8} onPress={onPress}>
    <View style={styles.rowLeftWrap}>
      {renderIcon(IconComponent, 22)}
      <Text style={styles.rowTitle}>{title}</Text>
    </View>
    <Text style={styles.chevron}>{'>'}</Text>
  </TouchableOpacity>
);

const ProfileScreen = () => {
  const navigation = useNavigation();
  return (
    <BackgroundColor>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerWrap}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('EditProfile')}>
            {renderIcon(SettingsIcon, 18)}
          </TouchableOpacity>
        </View>

        {/* Avatar and name */}
        <Image source={avatar} style={styles.avatar} />
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.userId}>Id: 75842469</Text>

        {/* First grid */}
        <View style={styles.card}>
          <View style={styles.grid}>
            <ActionItem
              IconComponent={WalletIcon}
              label="Wallet"
              onPress={() => navigation.navigate('Wallet')}
            />
            <ActionItem
              IconComponent={RankingIcon}
              label="Ranking"
              onPress={() => navigation.navigate('Ranking')}
            />
            <ActionItem
              IconComponent={CallHistoryIcon}
              label="Call History"
              onPress={() => navigation.navigate('HomeScreen')}
            />
            <ActionItem
              IconComponent={CallLevelIcon}
              label="Call Level"
              onPress={() => navigation.navigate('Level')}
            />

            <ActionItem
              IconComponent={FramesIcon}
              label="Frames"
              onPress={() => navigation.navigate('Frame')}
            />
            <ActionItem
              IconComponent={RulesIcon}
              label="Rules"
              onPress={() => navigation.navigate('Rules')}
            />
            <ActionItem
              IconComponent={WithdrawalIcon}
              label="Withdraw"
              onPress={() => navigation.navigate('Withdrawal')}
            />
            <ActionItem
              IconComponent={HelpSupportIcon}
              label="Help & Support"
              onPress={() => navigation.navigate('HelpAndSupport')}
            />
          </View>
        </View>

        {/* Second row options */}
        <View style={styles.cardSmall}>
          <View style={styles.row3}>
            <ActionItem
              IconComponent={ApplyHostIcon}
              label="Apply Hosting"
              onPress={() => navigation.navigate('ContactUs')}
            />
            <ActionItem
              IconComponent={VerificationIcon}
              label="Verification"
              onPress={() => navigation.navigate('Kyc')}
            />
            <ActionItem
              IconComponent={IdManageIcon}
              label="ID Manage"
              onPress={() => navigation.navigate('IdManage')}
            />
          </View>
        </View>

        {/* Settings-like list */}
        <View style={styles.card}>
          <RowButton
            IconComponent={LanguageIcon}
            title="Language"
            onPress={() => navigation.navigate('Language')}
          />
          <RowButton
            IconComponent={BlocklistIcon}
            title="Blocklist"
            onPress={() => navigation.navigate('Blacklist')}
          />
          <RowButton
            IconComponent={SettingsIcon}
            title="Settings"
            onPress={() => navigation.navigate('Setting')}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.9}>
          <Text style={styles.logoutText}>Logout</Text>
          {renderIcon(LogoutIcon, 16)}
        </TouchableOpacity>
        {/* Spacer to avoid overlap with bottom tab */}
        <View style={{ height: 90 }} />
      </ScrollView>
      <MagicMenuIndicator />
    </BackgroundColor>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 120,
    alignItems: 'center',
  },
  headerWrap: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '700',
  },
  editButton: {
    position: 'absolute',
    right: 20,
    top: 42,
    padding: 6,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginTop: 10,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  name: {
    marginTop: 10,
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  userId: {
    marginTop: 2,
    color: '#E0E7FF',
    fontSize: 12,
    opacity: 0.9,
  },
  card: {
    width: '88%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginTop: 18,
  },
  cardSmall: {
    width: '88%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginTop: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  row3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    width: '23%',
    height: 70,
    marginVertical: 8,
    backgroundColor: '#F3F8FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    marginTop: 6,
    fontSize: 11,
    color: '#0D99FF',
    textAlign: 'center',
    fontWeight: '600',
  },
  rowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  rowLeftWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowTitle: {
    marginLeft: 12,
    color: '#2D2D2D',
    fontSize: 16,
    fontWeight: '600',
  },
  chevron: {
    color: '#9AA1B2',
    fontSize: 16,
  },
  logoutBtn: {
    marginTop: 20,
    backgroundColor: '#fff',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    color: '#E11D48',
    fontWeight: '800',
    marginRight: 8,
  },
});

export default ProfileScreen;


