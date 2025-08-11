import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const Setting = () => {
  const navigation = useNavigation();
  const settingsOptions = [
    {
      id: 'account',
      title: 'Account',
      icon: 'person',
      onPress: () => navigation.navigate('ProfileScreen'),
    },
    {
      id: 'terms',
      title: 'Term of Service',
      icon: 'document-text',
      onPress: () => navigation.navigate('TermOfUse'),
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: 'shield-checkmark',
      onPress: () => navigation.navigate('PrivacyPolicy'),
    },
    {
      id: 'refund',
      title: 'Refund Policy',
      icon: 'card',
      onPress: () => navigation.navigate('RefundPolicy'),
    },
    {
      id: 'about',
      title: 'About Us',
      icon: 'information-circle',
      onPress: () => navigation.navigate('AboutUs'),
    },
    {
      id: 'contact',
      title: 'Contact Us',
      icon: 'call',
      onPress: () => navigation.navigate('ContactUs'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* Settings Options */}
        <View style={styles.settingsContainer}>
          {settingsOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.settingItem}
              onPress={option.onPress}
            >
              <View style={styles.settingLeft}>
                <Icon name={option.icon} size={24} color="#fff" />
                <Text style={styles.settingTitle}>{option.title}</Text>
              </View>
              <Icon name="chevron-forward" size={20} color="#fff" />
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    marginRight: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
    marginRight: 44, // To center the title accounting for back button
  },
  settingsContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 18,
    color: '#fff',
    marginLeft: 15,
    fontWeight: '500',
  },
});

export default Setting;
