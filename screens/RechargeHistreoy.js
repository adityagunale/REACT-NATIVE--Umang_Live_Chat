import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Dimensions
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const rechargeData = [
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
  { type: 'Seller', time: '10:02:03', inr: '₹ 100', date: '02/12/25', coin: 100 },
];

const RechargeHistory = () => {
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
          <Text style={styles.headerTitle}>Recharge History</Text>
        </View>
        
        <View style={styles.divider} />

        {/* Table Container - Full Screen */}
        <View style={styles.tableContainer}>
          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Table Header */}
            <View style={styles.tableHeader}>
              <View style={styles.headerCell}>
                <Text style={[styles.headerCellText, {color: '#fff'}]}>Type</Text>
              </View>
              <View style={styles.headerCell}>
                <Text style={styles.headerCellText}>Time</Text>
              </View>
              <View style={styles.headerCell}>
                <Text style={styles.headerCellText}>INR</Text>
              </View>
              <View style={styles.headerCell}>
                <Text style={styles.headerCellText}>Date</Text>
              </View>
              <View style={styles.headerCell}>
                <Text style={styles.headerCellText}>Coin</Text>
              </View>
            </View>
            
            {/* Table Rows */}
            {rechargeData.map((item, idx) => (
              <View key={idx} style={styles.tableRow}>
                <View style={styles.cell}>
                  <Text style={styles.cellText}>{item.type}</Text>
                </View>
                <View style={styles.cell}>
                  <Text style={styles.cellText}>{item.time}</Text>
                </View>
                <View style={styles.cell}>
                  <Text style={styles.cellText}>{item.inr}</Text>
                </View>
                <View style={styles.cell}>
                  <Text style={styles.cellText}>{item.date}</Text>
                </View>
                <View style={[styles.cell, styles.coinCell]}>
                  <Icon name="logo-bitcoin" size={18} color="#f7b731" style={{marginRight: 4}} />
                  <Text style={styles.coinText}>{item.coin}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#fff',
    width: '100%',
    opacity: 0.3,
  },
  tableContainer: {
    flex: 1,
    width: '100%',
    paddingTop: 15,
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#21d6ff',
    marginBottom: 8,
    marginHorizontal: 10,
    paddingVertical: 12,
  },
  headerCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCellText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 15,
    marginHorizontal: 10,
    minHeight: 50,
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellText: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    fontWeight: '500',
  },
  coinCell: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});

export default RechargeHistory;