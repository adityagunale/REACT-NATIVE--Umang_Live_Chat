import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const Earning = () => {
  // Sample transaction data
  const transactions = [
    { name: 'Rohit', time: '09:05', coins: 95 },
    { name: 'Deepak Kumar', time: '10:05', coins: 105 },
    { name: 'Deepak Kumar', time: '10:05', coins: 105 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Earning</Text>
          <TouchableOpacity>
            <Text style={styles.recordText}>Record</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {/* Coin Balance Section */}
          <View style={styles.coinBalanceContainer}>
            <LinearGradient
              colors={['#d6a92d', '#b58024']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.coinBalanceCard}
            >
              <View style={styles.coinBalanceContent}>
                <View style={styles.coinBalanceLeft}>
                  <Text style={styles.myCoinsText}>My coins</Text>
                  <Text style={styles.coinAmount}>10089</Text>
                </View>
                <View style={styles.coinIconContainer}>
                  <Icon name="logo-bitcoin" size={40} color="#fff" />
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Transaction List Section */}
          <View style={styles.transactionContainer}>
            {/* List Header */}
            <View style={styles.listHeader}>
              <Text style={styles.headerName}>Name</Text>
              <Text style={styles.headerTime}></Text>
              <Text style={styles.headerCoin}>Coin</Text>
            </View>

            {/* Transaction Items */}
            {transactions.map((transaction, index) => (
              <View key={index} style={styles.transactionItem}>
                <Text style={styles.transactionName}>{transaction.name}</Text>
                <Text style={styles.transactionTime}>{transaction.time}</Text>
                <View style={styles.coinValueContainer}>
                  <Text style={styles.coinValue}>{transaction.coins}</Text>
                  <Icon name="logo-bitcoin" size={16} color="#D4AF37" style={styles.coinIcon} />
                </View>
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
  },
  gradientBackground: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  recordText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  coinBalanceContainer: {
    marginBottom: 30,
  },
  coinBalanceCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#D4AF37',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  coinBalanceContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coinBalanceLeft: {
    flex: 1,
  },
  myCoinsText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 8,
    fontWeight: '500',
  },
  coinAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  coinIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionContainer: {
    borderRadius: 15,
    padding: 20,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: 15,
  },
  headerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  headerTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  headerCoin: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    textAlign: 'right',
    marginRight:17

  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  transactionName: {
    fontSize: 16,
    color: '#fff',
    flex: 1,
    fontWeight: '500',
  },
  transactionTime: {
    fontSize: 16,
    color: '#fff',
    flex: 1,
    textAlign: 'center',
    fontWeight: '500',
  },
  coinValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  coinValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    marginRight: 5,
  },
  coinIcon: {
    marginLeft: 2,
  },
});

export default Earning;
