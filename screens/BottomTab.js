import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const MagicMenuIndicator = () => {
  const navigation = useNavigation();
  const [activeIndex, setActiveIndex] = useState(0);
  const screenWidth = Dimensions.get('window').width;
  const tabCount = 3;
  const tabWidth = screenWidth / tabCount;

  const indicatorPosition = useRef(new Animated.Value(0)).current;

  const iconAnimations = Array(tabCount)
    .fill()
    .map((_, i) => useRef(new Animated.Value(i === 0 ? -32 : 0)).current);

  const textAnimations = Array(tabCount)
    .fill()
    .map((_, i) => useRef(new Animated.Value(i === 0 ? 1 : 0)).current);

  const menuItems = [
    { icon: 'home-outline', text: 'Home' },
    { icon: 'person-outline', text: 'Profile' },
    { icon: 'chatbubble-outline', text: 'Messages' },
  ];

  const handlePress = (index) => {
    setActiveIndex(index);

    Animated.timing(indicatorPosition, {
      toValue: tabWidth * index,
      duration: 300,
      useNativeDriver: true,
    }).start();

    iconAnimations.forEach((anim, i) => {
      Animated.timing(anim, {
        toValue: i === index ? -32 : 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });

    textAnimations.forEach((anim, i) => {
      Animated.timing(anim, {
        toValue: i === index ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });

    const item = menuItems[index];
    if (item?.text === 'Profile') {
      navigation.navigate('ProfileScreen');
    }
    if (item?.text === 'Messages') {
      navigation.navigate('Massage');
    }
    if (item?.text === 'Home') {
      navigation.navigate('HomeScreen');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.navigation}>
        <View style={[styles.menuList, { width: screenWidth }]}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.listItem, { width: tabWidth }]}
              onPress={() => handlePress(index)}
              activeOpacity={1}
            >
              <View style={styles.link}>
                <Animated.View
                  style={{
                    transform: [{ translateY: iconAnimations[index] }],
                  }}
                >
                  <Icon
                    name={item.icon}
                    size={24}
                    color="#222327"
                  />
                </Animated.View>
                <Animated.Text
                  style={{
                    ...styles.textLabel,
                    opacity: textAnimations[index],
                    transform: [
                      {
                        translateY: textAnimations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [20, 10],
                        }),
                      },
                    ],
                  }}
                >
                  {item.text}
                </Animated.Text>
              </View>
            </TouchableOpacity>
          ))}

          {/* Floating Circle with Active Icon */}
          <Animated.View
            style={[
              styles.floatingCircle,
              {
                width: tabWidth,
                transform: [{ translateX: indicatorPosition }],
              },
            ]}
          >
            <View style={styles.circleIconWrapper}>
              <Icon
                name={menuItems[activeIndex].icon}
                size={26}
                color="#fff"
              />
            </View>
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  navigation: {
    width: '100%',
    height: 70,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  menuList: {
    flexDirection: 'row',
    position: 'relative',
  },
  listItem: {
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  link: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  textLabel: {
    position: 'absolute',
    color: '#222327',
    fontWeight: '600',
    fontSize: 15,
    bottom: 20,
    textAlign: 'center',
  },
  floatingCircle: {
    position: 'absolute',
    top: -27,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
   
  },
  circleIconWrapper: {
    width: 60,
    height: 60,
    backgroundColor: '#29fd53',
    borderRadius: 30,
    borderWidth: 5,
    borderColor: '#222327',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MagicMenuIndicator;
