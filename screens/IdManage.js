import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Dimensions
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const IdManage = () => {
  const [isEnabled, setIsEnabled] = React.useState(true);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0a043c', '#0a043c', '#1a237e']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ID Mange</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.contentContainer}>
          {/* User Card */}
          <LinearGradient
             colors={['#0143fe', '#0cb9fb']}
             start={{x: 0, y: 0}}
             end={{x: 0, y: 1}}
             style={styles.userCard}
            
          >
            <View style={styles.userInfo}>
              <Image 
                source={require('../assets/avtar.jpg')} 
                style={styles.avatar} 
              />
              <View style={styles.userDetails}>
                <Text style={styles.userDetailText}><Text style={styles.label}>Name:</Text> Moon</Text>
                <Text style={styles.userDetailText}><Text style={styles.label}>Id No:</Text> 12345678</Text>
                <Text style={styles.userDetailText}><Text style={styles.label}>User Name:</Text> Moon1234</Text>
                <View style={styles.toggleContainer}>
                  <Text style={[styles.userDetailText, {marginRight: 10}]}>
                    <Text style={styles.label}>ID Active / Deactive :</Text> {isEnabled ? 'Active' : 'Inactive'}
                  </Text>
                  <Switch
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
                    onValueChange={toggleSwitch}
                    value={isEnabled}
                  />
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* Time Tracking Table */}
          <View style={styles.tableContainer}>
            {/* Table Header */}
            <View style={styles.tableHeader}>
              <Text style={styles.headerText}>Date</Text>
              <Text style={styles.headerText}>Start Time</Text>
              <Text style={styles.headerText}>End Time</Text>
              <Text style={styles.headerText}>Total Time</Text>
            </View>

            {/* Table Rows */}
            {[1, 2, 3].map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={styles.cellText}>08/08/2025</Text>
                <Text style={styles.cellText}>02:08:25AM</Text>
                <Text style={styles.cellText}>02:25:25AM</Text>
                <Text style={styles.cellText}>00:50:10</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a043c',
  },
  gradientBackground: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    marginTop:30
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  contentContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  userCard: {
    borderRadius: 22,
    padding: 15,
    marginBottom: 20,
    elevation: 5,
    borderColor: '#21d6ff',
    borderWidth:2
  },
 
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#4fc3f7',
    marginRight: 15,
  },
  userDetails: {
    flex: 1,
  },
  userDetailText: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 5,
  },
  label: {
    fontWeight: 'bold',
    color: '#ffff',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  tableContainer: {
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1e3c72',
    paddingVertical: 12,
  },
  headerText: {
    flex: 1,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 60, 114, 0.6)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
  },
  cellText: {
    flex: 1,
    color: '#fff',
    textAlign: 'center',
    fontSize: 14,
  },
});

export default IdManage;