import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const rankData = [
  { range: '1-3' },
  { range: '3-5' },
  { range: '5-10' },
  { range: '10-20' },
  { range: '20-50' },
];

const Frame = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Top Card */}
          <View style={styles.topCardWrapper}>
            <LinearGradient
              colors={["#ffffff", "#2bf3f8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.topCardBorder}
            >
              <View style={styles.topCard}>
                <Image
                  source={require('../assets/avtar.jpg')}
                  style={styles.profileImage}
                  resizeMode="cover"
                />
                <View style={styles.topCardTextContainer}>
                  <Text style={styles.myRankText}>My Rank</Text>
                  <Text style={styles.topRankText}>Top 1</Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Rank Table */}
          <LinearGradient
            colors={["#002473", "#1a4af0", "#0a4df7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.tableWrapper}
          >
            <View style={styles.tableHeaderRow}>
              <Text style={styles.tableHeaderCell}>Rank</Text>
              <Text style={styles.tableHeaderCell}>Frame</Text>
            </View>
            <View style={styles.tableDivider} />
            {rankData.map((item, idx) => (
              <View key={idx} style={styles.tableRow}>
                <Text style={styles.tableCell}>{item.range}</Text>
                <View style={{flex: 1, alignItems: 'center'}}>
                  <Image
                    source={require('../assets/coin.jpg')}
                    style={styles.frameImage}
                    resizeMode="contain"
                  />
                </View>
              </View>
            ))}
          </LinearGradient>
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
  scrollContent: {
    paddingBottom: 30,
    paddingTop: 40,
  },
  topCardWrapper: {
    marginHorizontal: 12,
    marginBottom: 30,
    marginTop:30
  },
  topCardBorder: {
    borderRadius: 18,
    padding: 2,
  },
  topCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: 'rgba(54, 14, 173, 0.8)',
    padding: 18,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#21d6ff',
  },
  topCardTextContainer: {
    marginLeft: 20,
    flex: 1,
    justifyContent: 'center',
  },
  myRankText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  topRankText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  tableWrapper: {
    marginHorizontal: 10,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#21d6ff',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  tableHeaderCell: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
    textAlign: 'center',
  },
  tableDivider: {
    height: 1,
    backgroundColor: '#fff',
    opacity: 0.3,
    marginBottom: 5,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.10)',
    minHeight: 44,
    paddingHorizontal: 8,
  },
  tableCell: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '500',
    alignSelf: 'center',
  },
  frameImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#ffb300',
    backgroundColor: '#fff',
    alignSelf: 'center',
  },
});

export default Frame;