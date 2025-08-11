import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const Rules = () => {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        locations={[0, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientBackground}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {/* Title Section */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Rules And Regulation</Text>
              <View style={styles.underline} />
            </View>

            {/* Host Rules Section */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Host Rules</Text>
              
              <View style={styles.ruleItem}>
                <View style={styles.bullet} />
                <Text style={styles.ruleText}>
                  Do Not Share Your Personal Information{"\n"}
                  Like Fb , Insta , Mobile No With User
                </Text>
              </View>
              
              <View style={styles.ruleItem}>
                <View style={styles.bullet} />
                <Text style={styles.ruleText}>
                  Do Not Remain Quiet After Picking{"\n"}
                  Up The Calls
                </Text>
              </View>
              
              <View style={styles.ruleItem}>
                <View style={styles.bullet} />
                <Text style={styles.ruleText}>
                  Don't Act Rude With The Users
                </Text>
              </View>
              
              <View style={styles.ruleItem}>
                <View style={styles.bullet} />
                <Text style={styles.ruleText}>
                  Don't Force For Too Much Gifting
                </Text>
              </View>
            </View>

            {/* Users Rules Section */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Users Rules</Text>
            </View>

            {/* Note Section */}
            <View style={styles.noteContainer}>
              <Text style={styles.noteTitle}>Note</Text>
              <Text style={styles.noteText}>
                If any of the above rules are not{"\n"}
                followed , our AI tools will deduct{"\n"}
                And Block Your Wallet And Account
              </Text>
            </View>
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
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 50,
    marginTop: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  underline: {
    width: 60,
    height: 3,
    backgroundColor: '#03dcfe',
    borderRadius: 2,
  },
  sectionContainer: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginTop: 8,
    marginRight: 15,
  },
  ruleText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
    flex: 1,
  },
  noteContainer: {
    alignItems: 'center',
    marginTop: 60,
    paddingBottom: 40,
  },
  noteTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textDecorationLine: 'underline',
  },
  noteText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default Rules;