import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'react-native-linear-gradient';
import BackgroundColor from './BackgroundColor';

const { width } = Dimensions.get('window');

const Ranking = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Daily');
  const [activeMetric, setActiveMetric] = useState('Call');

  const tabs = ['Daily', 'Weekly', 'Monthly'];
  const metrics = ['Call', 'Time', 'Coins'];

  const rankingData = {
    Daily: {
      Call: [
        { id: 1, name: 'Aditya', value: '10' },
        { id: 2, name: 'Aditya', value: '10' },
        { id: 3, name: 'Aditya', value: '10' },
        { id: 4, name: 'Aditya', value: '10' },
      ],
      Time: [
        { id: 1, name: 'Aditya', value: '10:10:10' },
        { id: 2, name: 'Aditya', value: '10:10:10' },
        { id: 3, name: 'Aditya', value: '10:10:10' },
        { id: 4, name: 'Aditya', value: '10:10:10' },
      ],
      Coins: [
        { id: 1, name: 'Aditya', value: '10000' },
        { id: 2, name: 'Aditya', value: '10000' },
        { id: 3, name: 'Aditya', value: '10000' },
        { id: 4, name: 'Aditya', value: '10000' },
      ]
    },
    Weekly: {
      Call: [
        { id: 1, name: 'Aditya', value: '70' },
        { id: 2, name: 'Aditya', value: '70' },
        { id: 3, name: 'Aditya', value: '70' },
        { id: 4, name: 'Aditya', value: '70' },
      ],
      Time: [
        { id: 1, name: 'Aditya', value: '70:10:10' },
        { id: 2, name: 'Aditya', value: '70:10:10' },
        { id: 3, name: 'Aditya', value: '70:10:10' },
        { id: 4, name: 'Aditya', value: '70:10:10' },
      ],
      Coins: [
        { id: 1, name: 'Aditya', value: '70000' },
        { id: 2, name: 'Aditya', value: '70000' },
        { id: 3, name: 'Aditya', value: '70000' },
        { id: 4, name: 'Aditya', value: '70000' },
      ]
    },
    Monthly: {
      Call: [
        { id: 1, name: 'Aditya', value: '300' },
        { id: 2, name: 'Aditya', value: '300' },
        { id: 3, name: 'Aditya', value: '300' },
        { id: 4, name: 'Aditya', value: '300' },
      ],
      Time: [
        { id: 1, name: 'Aditya', value: '300:10:10' },
        { id: 2, name: 'Aditya', value: '300:10:10' },
        { id: 3, name: 'Aditya', value: '300:10:10' },
        { id: 4, name: 'Aditya', value: '300:10:10' },
      ],
      Coins: [
        { id: 1, name: 'Aditya', value: '300000' },
        { id: 2, name: 'Aditya', value: '300000' },
        { id: 3, name: 'Aditya', value: '300000' },
        { id: 4, name: 'Aditya', value: '300000' },
      ]
    }
  };

  const getDateRange = () => {
    const today = new Date();
    const formatDate = (date) => {
      return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
    };

    if (activeTab === 'Daily') {
      return `Today (${formatDate(today)}) 00:00AM - 23:59PM`;
    } else if (activeTab === 'Weekly') {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      return `Week (${formatDate(weekStart)}-${formatDate(weekEnd)}) 00:00AM- (${formatDate(weekEnd)})23:59PM`;
    } else {
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
      const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      return `Month (${formatDate(monthStart)}) 00:00AM-(${formatDate(monthEnd)})23:59PM`;
    }
  };

  const RankingRow = ({ rank, name, value }) => {
    const isTopThree = rank <= 4;
    const rankText = isTopThree ? `Top ${rank}.` : `${rank}.`;

    return (
      <View style={styles.rankingRow}>
        <View style={styles.rankColumn}>
          <Text style={styles.rankText}>{rankText}</Text>
        </View>
        <View style={styles.nameColumn}>
          <Text style={styles.nameText}>{name}</Text>
        </View>
        <View style={styles.valueColumn}>
          <Text style={styles.valueText}>{value}</Text>
        </View>
      </View>
    );
  };

  return (
    <BackgroundColor style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.container}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ranking</Text>
          <View style={styles.headerRight}>
            
          </View>
        </View>

        {/* Main Tab Container */}
        <View style={styles.mainTabContainer}>
          {tabs.map((tab, index) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.mainTab,
                activeTab === tab && styles.activeMainTab,
                index === 0 && styles.firstTab,
                index === tabs.length - 1 && styles.lastTab
              ]}
              onPress={() => setActiveTab(tab)}
            >
              {activeTab === tab && (
                <LinearGradient
                  colors={['#b60a16', '#ff0ae6']}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 0}}
                  style={styles.activeMainTabGradient}
                />
              )}
              <Text style={[
                styles.mainTabText,
                activeTab === tab && styles.activeMainTabText,
                { position: 'relative' }
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

      {/* Metric Tab Container */}
      <View style={styles.metricTabContainer}>
        {metrics.map((metric, index) => (
          <TouchableOpacity
            key={metric}
            style={[
              styles.metricTab,
              activeMetric === metric && styles.activeMetricTab,
              index === 0 && styles.firstMetricTab,
              index === metrics.length - 1 && styles.lastMetricTab
            ]}
            onPress={() => setActiveMetric(metric)}
          >
            {activeMetric === metric && (
              <LinearGradient
                colors={['#0824f6', '#09e2fe']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.activeMetricTabGradient}
              />
            )}
            <Text style={[
              styles.metricTabText,
              activeMetric === metric && styles.activeMetricTabText,
              { position: 'relative' }
            ]}>
              {metric}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Date Range */}
      <View style={styles.dateRangeContainer}>
        <Text style={styles.dateRangeText}>{getDateRange()}</Text>
      </View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <View style={styles.rankColumn}>
          <Text style={styles.headerText}>No</Text>
        </View>
        <View style={styles.nameColumn}>
          <Text style={styles.headerText}>Name</Text>
        </View>
        <View style={styles.valueColumn}>
          <Text style={styles.headerText}>
            {activeMetric === 'Call' ? 'Calls' : activeMetric === 'Time' ? 'Time' : 'Coins'}
          </Text>
        </View>
      </View>

      {/* Ranking List */}
      <ScrollView style={styles.rankingContainer} showsVerticalScrollIndicator={false}>
        {rankingData[activeTab][activeMetric].map((item) => (
          <RankingRow
            key={item.id}
            rank={item.id}
            name={item.name}
            value={item.value}
          />
        ))}
        <View style={styles.bottomSpacing} />
      </ScrollView>
      </LinearGradient>
    </BackgroundColor>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerRight: {
    padding: 8,
  },
  iconButton: {
    padding: 8,
  },
  yellowCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFD700',
  },
  mainTabContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  mainTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeMainTab: {
    backgroundColor: 'transparent',
    overflow: 'hidden',
    borderRadius: 25,
  },
  activeMainTabGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  firstTab: {
    borderTopLeftRadius: 25,
    borderBottomLeftRadius: 25,
  },
  lastTab: {
    borderTopRightRadius: 25,
    borderBottomRightRadius: 25,
  },
  mainTabText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
  activeMainTabText: {
    color: 'white',
    fontWeight: 'bold',
  },
  metricTabContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  metricTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeMetricTab: {
    backgroundColor: 'transparent',
    overflow: 'hidden',
    borderRadius: 25,
  },
  activeMetricTabGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    borderRadius: 25,
  },
  firstMetricTab: {
    borderTopLeftRadius: 25,
    borderBottomLeftRadius: 25,
  },
  lastMetricTab: {
    borderTopRightRadius: 25,
    borderBottomRightRadius: 25,
  },
  metricTabText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
  activeMetricTabText: {
    color: 'white',
    fontWeight: 'bold',
  },
  dateRangeContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  dateRangeText: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
  },
  tableHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.3)',
  },
  rankColumn: {
    flex: 1,
  },
  nameColumn: {
    flex: 2,
    alignItems: 'center',
  },
  valueColumn: {
    flex: 1.5,
    alignItems: 'flex-end',
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  rankingContainer: {
    flex: 1,
  },
  rankingRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  rankText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
  nameText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
  valueText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default Ranking;