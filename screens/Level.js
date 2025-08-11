import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const levelData = [
  { level: 'Level 1.', call: '500/W', time: '50H/W', earning: '3.30' },
  { level: 'Level 2.', call: '250/W', time: '25H/W', earning: '3.00' },
  { level: 'Level 3.', call: '200/W', time: '20H/W', earning: '2.80' },
  { level: 'Level 4.', call: '100/W', time: '10H/W', earning: '2.60' },
  { level: 'Level 5.', call: '50/W', time: '5H/W', earning: '2.30' },
  { level: 'Level 6.', call: '20/W', time: '2H/W', earning: '1.70' },
];

const Level = () => {
  // Example progress values
  const callProgress = 0.85; // 85%
  const minProgress = 0.65; // 65%

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Level</Text>
        </View>
        <View style={styles.divider} />

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Profile & Progress Section */}
          <View style={styles.profileSection}>
            <LinearGradient
              colors={["#ffffff", "#2bf3f8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.profileBorder}
            >
              <View style={styles.profileCardNew}>
                <Image
                  source={require('../assets/avtar.jpg')}
                  style={styles.profileImageNew}
                  resizeMode="cover"
                />
                <View style={styles.profileTextContainer}>
                  <Text style={styles.profileName}>Moon</Text>
                  <View style={styles.progressRowNew}>
                    <Text style={styles.progressLabelNew}>Call</Text>
                    <View style={styles.progressBarContainerNew}>
                      <View style={[styles.progressBarNew, { width: `${callProgress * 100}%`, backgroundColor: '#21d6ff' }]} />
                    </View>
                    <Text style={styles.progressValueNew}>13,570</Text>
                    <Text style={styles.progressLevelNew}>Lv. 10</Text>
                  </View>
                  <View style={styles.progressRowNew}>
                    <Text style={styles.progressLabelNew}>Min</Text>
                    <View style={styles.progressBarContainerNew}>
                      <View style={[styles.progressBarNew, { width: `${minProgress * 100}%`, backgroundColor: '#21d6ff' }]} />
                    </View>
                    <Text style={styles.progressValueNew}>14,800</Text>
                    <Text style={styles.progressLevelNew}>Lv. 10</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Upgrade Table Section */}
          <View style={styles.tableSection}>
            <View style={styles.upgradeHeader}>
              <TouchableOpacity style={styles.upgradeButton}>
                <Text style={styles.upgradeButtonText}>How To Upgrade ?</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.levelTable}>
              {/* Table Header */}
              <View style={styles.tableHeaderRow}>
                <Text style={[styles.tableHeaderCell, { flex: 1.5 }]}>Level</Text>
                <Text style={styles.tableHeaderCell}>Total Call</Text>
                <Text style={styles.tableHeaderCell}>Total Time</Text>
                <Text style={styles.tableHeaderCell}>Earning/Min</Text>
              </View>
              {/* Table Rows */}
              {levelData.map((item, idx) => (
                <View key={idx} style={styles.tableRow}>
                  <Text style={[styles.tableCell, { flex: 1.5 }]}>{item.level}</Text>
                  <Text style={styles.tableCell}>{item.call}</Text>
                  <Text style={styles.tableCell}>{item.time}</Text>
                  <Text style={styles.tableCell}>{item.earning}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    height: height,
  },
  gradientBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 15,
    width: '100%',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 20,
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  divider: {
    height: 1,
    backgroundColor: '#fff',
    width: '100%',
    opacity: 0.3,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  profileSection: {
    marginTop: 20,
    marginHorizontal: 12,
    marginBottom: 20,
  },
  profileBorder: {
    borderRadius: 20,
    padding: 2, // Border thickness
  },
  profileCardNew: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 18,
    backgroundColor: 'rgba(54, 14, 173, 0.8)',
  },
  profileImageNew: {
    width: 60,
    height: 60,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#21d6ff',
  },
  profileTextContainer: {
    marginLeft: 25,
    flex: 1,
  },
  profileName: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  progressRowNew: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  progressLabelNew: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    width: 50,
  },
  progressBarContainerNew: {
    height: 8,
    width: 100,
    backgroundColor: '#e0e7ff',
    borderRadius: 4,
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  progressBarNew: {
    height: 8,
    borderRadius: 4,
  },
  progressValueNew: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    marginLeft: 10,
  },
  progressLevelNew: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    marginLeft: 10,
  },
  tableSection: {
    marginHorizontal: 10,
    marginTop: 10,
    backgroundColor: 'transparent',
    borderRadius: 16,
    paddingBottom: 10,
  },
  upgradeHeader: {
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },
  upgradeButton: {
    backgroundColor: '#ff1fa7',
    paddingHorizontal: 24,
    paddingVertical: 6,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff1fa7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  upgradeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  levelTable: {
    backgroundColor: 'rgba(255,0,255,0.12)',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#21d6ff',
    paddingVertical: 10,
    marginHorizontal: 2,
    marginBottom: 10,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#ff1fa7',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingVertical: 10,
    marginBottom: 10,
    paddingHorizontal: 8,
    marginTop:-10
  },
  tableHeaderCell: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.10)',
    paddingHorizontal: 8,
  },
  tableCell: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default Level;
