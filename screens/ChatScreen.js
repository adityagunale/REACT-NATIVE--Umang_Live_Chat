import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const Massage = () => {
  const userImage = require('../assets/avtar.jpg');
  const receiverImage = require('../assets/avtar.jpg');

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        {/* Back Button */}
        <View style={styles.topBackButton}>
          <TouchableOpacity style={styles.backButtonContainer}>
            <Icon name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Header */}
        <View style={styles.headerContainer}>
          <LinearGradient
            colors={['#ffffff', '#2bf3f8']}
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            style={styles.headerBorder}
          >
            <View style={styles.header}>
              <Image source={userImage} style={styles.headerImage} />
              <View style={styles.headerTextContainer}>
                <Text style={styles.userName}>Moon</Text>
                <Text style={styles.status}>● <Text style={styles.status1}>Active 5 Minutes Ago</Text></Text>
               
              </View>
            </View>
          </LinearGradient>
        </View>

        <ScrollView contentContainerStyle={styles.chatContainer}>
          {/* First Message Group */}
          <Text style={styles.timestamp}>Mon, 10:05 AM</Text>
          
          {/* Received Message */}
          <View style={styles.messageRowLeft}>
            <Image source={userImage} style={styles.avatarRed} />
            <LinearGradient
              colors={['#252980', '#1b3fa4']}
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              style={styles.bubbleLeft}
            >
              <Text style={styles.messageText}>Hello</Text>
            </LinearGradient>
          </View>

          {/* Sent Message */}
          <View style={styles.messageRowRight}>
            <LinearGradient
              colors={['#2d0e0e', '#2bf3f8']}
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              style={styles.bubbleRightBorder}
            >
              <LinearGradient
                colors={['#252980', '#1b3fa4']}
                start={{x: 0, y: 0}}
                end={{x: 0, y: 1}}
                style={styles.bubbleRightInner}
              >
                <Text style={styles.messageText}>Hello</Text>
              </LinearGradient>
            </LinearGradient>
            <Image source={receiverImage} style={styles.avatarBlue} />
          </View>
          <Text style={styles.seenText}>Seen 10:11:25</Text>

          {/* Second Message Group */}
          <Text style={styles.timestamp}>Mon, 10:10 AM</Text>
          
          {/* Received Message */}
          <View style={styles.messageRowLeft}>
            <Image source={userImage} style={styles.avatarRed} />
            <LinearGradient
              colors={['#252980', '#1b3fa4']}
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              style={styles.bubbleLeft}
            >
              <Text style={styles.messageText}>Hello</Text>
            </LinearGradient>
          </View>

          {/* Sent Message */}
          <View style={styles.messageRowRight}>
            <LinearGradient
              colors={['#2d0e0e', '#2bf3f8']}
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              style={styles.bubbleRightBorder}
            >
              <LinearGradient
                colors={['#252980', '#1b3fa4']}
                start={{x: 0, y: 0}}
                end={{x: 0, y: 1}}
                style={styles.bubbleRightInner}
              >
                <Text style={styles.messageText}>Hello</Text>
              </LinearGradient>
            </LinearGradient>
            <Image source={receiverImage} style={styles.avatarBlue} />
          </View>
          <Text style={styles.seenText}>Seen 10:11:25</Text>
        </ScrollView>

        {/* Input Bar */}
        <View style={styles.inputContainer}>
          <LinearGradient
            colors={['#17096b', '#083fe4']}
            style={styles.inputBox}
          >
            <Icon name="camera" size={30} color="#0ff" style={{ marginHorizontal: 8 }} />
            <TextInput
              placeholder="Type Here"
              placeholderTextColor="#fff"
              style={styles.input}
            />
            <TouchableOpacity>
              <Icon name="send" size={30} color="#0ff" />
            </TouchableOpacity>
          </LinearGradient>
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
  topBackButton: {
    marginTop: 50,
    marginLeft: 20,
    marginBottom: 10,
  },
  backButtonContainer: {
    padding: 8,
  },
  headerContainer: {
    marginHorizontal: 12,
    marginBottom: 8,
  },
  headerBorder: {
    borderRadius: 20,
    padding: 2, // This creates the border thickness
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 18, // Slightly smaller to account for border
    backgroundColor: 'rgba(54, 14, 173, 0.8)', // Dark background for content
  },
  headerImage: {
    width: 55,
    height: 55,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#21d6ff',
  },
  headerTextContainer: {
    marginLeft: 25,
  },
  userName: {
    fontSize: 27,
    fontWeight: 'bold',
    fontWeight: 700,
    color: '#fff',
  },
  status: {
    color: '#4ade80',
    fontSize: 15,
    fontWeight: 700,
  },
  status1: {
    color: '#ffff',
    fontSize: 15,
    fontWeight: 700,
  },
  chatContainer: {
    paddingHorizontal: 12,
    paddingBottom: 80,
  },
  timestamp: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    marginVertical: 16,
    fontWeight: '500',
  },
  messageRowLeft: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 6,
  },
  messageRowRight: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginVertical: 6,
  },
  bubbleLeft: {
    maxWidth: '70%',
    width:100,
    padding: 6,
    borderRadius: 24,
    marginLeft: 8,
    borderWidth: 2,
    borderColor: '#00FFFF',
    shadowColor: '#00FFFF',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  bubbleRightBorder: {
    maxWidth: '70%',
    width: 100,
    borderRadius: 24,
    marginRight: 8,
    padding: 2, // Border thickness
  },
  bubbleRightInner: {
    padding: 6,
    borderRadius: 22, // Slightly smaller to account for border
  },
  messageText: {
    color: '#fff',
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 500,
  },
  seenText: {
    fontSize: 13,
    color: '#fff',
    alignSelf: 'flex-end',
    marginRight: 56,
    marginTop: 1,
  },
  avatarRed: {
    width: 48,
    height: 48,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#f00',
  },
  avatarBlue: {
    width: 48,
    height: 48,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#21d6ff',
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 7,
    backgroundColor: 'transparent',
    marginBottom: 10,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: '#21d6ff',
  },
  input: {
    flex: 1,
    color: '#fff',
    paddingHorizontal: 8,
    fontSize: 16,
  },
});

export default Massage;
