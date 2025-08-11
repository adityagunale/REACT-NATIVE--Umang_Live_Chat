import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Alert,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithCredential,
} from '@react-native-firebase/auth';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { WEB_CLIENT_ID } from '@env';
// Assuming GOOGLE_WEB_CLIENT_ID is handled by a Babel plugin or similar for .env
// If not, you might need to manually define it or adjust your environment setup.
const GOOGLE_WEB_CLIENT_ID = "649939132906-tk8b92keqnqgk15354oi1ovmkol7pv8k.apps.googleusercontent.com"; // Example for direct access if not using @env

import EmailIcon from '../assets/Login/email.png';
import LockIcon from '../assets/Login/lock.png';
import EyeIcon from '../assets/Login/eyes.png';
import EyeOffIcon from '../assets/Login/eye-off.png';
import GoogleLogo from '../assets/Login/google-icon.png';
import AppLogo from '../assets/AppLogo.png';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackgroundColor from './BackgroundColor';

const { width, height } = Dimensions.get('window');

const UmangLoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const userFrom = 'app';

  useEffect(() => {
    console.log('GOOGLE_WEB_CLIENT_ID:', GOOGLE_WEB_CLIENT_ID);
    GoogleSignin.configure({
      webClientId: GOOGLE_WEB_CLIENT_ID,
    });
  }, []);

  // Login action handled via navigation below

  const handleGoogledata = async (formData) => {
    try {
      // Backend API integration placeholder
      Alert.alert('Backend Skipped', 'Replace this with API call.');
      return true;
    } catch (error) {
      console.error('Google Backend Error:', error);
      Alert.alert('Error', 'Google login failed at backend.');
      return false;
    }
  };

  const onGoogleButtonPress = async () => {
    try {
       const isPlayServicesAvailable = await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
       console.log('isPlayServicesAvailable:', isPlayServicesAvailable);
      // const user = await GoogleSignin.signOut(); // Ensure fresh login
      // console.log('Google Sign-Out Response:', user); 
      const userInfo = await GoogleSignin.signIn();
      
      console.log('Google Sign-In Response:', userInfo);

      const idToken = userInfo.data.idToken;
      console.log('ID Token:', idToken);
      if (!idToken) throw new Error('ID token missing')
      const credential = GoogleAuthProvider.credential(idToken);
         console.log('User Credential:', credential);
      const userCredential = await signInWithCredential(getAuth(), credential);
      console.log('User Credential:', userCredential);
      if (userCredential?.user) {
        const deviceId = DeviceInfo.getUniqueId();
        const formData = { userFrom, googleIdToken: idToken, deviceId };

        const success = await handleGoogledata(formData);
        if (success) {
          // ✅ Google login goes to CallHome directly
          navigation.replace('Home');
        }
      }
    } catch (error) {
      console.log('Error full:', JSON.stringify(error, null, 2));

      console.log('Google Sign-In Error:', error);
      Alert.alert('Google Sign-In Error', error?.message || 'Unknown error');
    }
  };


  return (
    <BackgroundColor>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Image source={AppLogo} style={styles.logo} resizeMode="contain" />
          </View>

        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome to Umang!</Text>
          <Text style={styles.subtitleText}>Login to continue</Text>
        </View>

        <View style={styles.formSection}>
          <View style={styles.inputContainer}>
            <Image source={EmailIcon} style={styles.inputIconImage} />
            <TextInput
              style={styles.textInput}
              placeholder="Phone Number"
              placeholderTextColor="#A6A6C3"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={LockIcon} style={styles.inputIconImage} />
            <TextInput
              style={styles.textInput}
              placeholder="Password"
              placeholderTextColor="#A6A6C3"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPressIn={() => setShowPassword(true)}
              onPressOut={() => setShowPassword(false)}
            >
              <Image
                source={showPassword ? EyeIcon : EyeOffIcon}
                style={styles.passwordToggleIcon}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('GenderSelectionScreen')}>
            <LinearGradient
              colors={['#3A6FF8', '#A33CFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.loginButtonGradient}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => Alert.alert('Forgot Password?', 'Coming soon')}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('MobileVerification', {})}>
          <Text style={styles.createAccountText}>Create a New Account</Text>
        </TouchableOpacity>
        </View>

        <View style={styles.socialSection}>
          <TouchableOpacity style={styles.googleIconOnly} onPress={onGoogleButtonPress}>
            <Image source={GoogleLogo} style={styles.socialLogo} resizeMode="contain" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </BackgroundColor>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
},

  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 10,
    paddingBottom: 10,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  logo: {
    width: 250,
    height: 250,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 50,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitleText: {
    fontSize: 16,
    color: '#A6A6C3',
    textAlign: 'center',
  },
  formSection: {
    marginBottom: 40,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#070628',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#200F7D',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 20,
  },
  inputIconImage: {
    width: 20,
    height: 20,
    tintColor: '#8b5cf6',
    marginRight: 15,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    paddingVertical: 5,
  },
  eyeIcon: {
    marginLeft: 25,
  },
  passwordToggleIcon: {
    width: 20,
    height: 20,
    tintColor: '#8b5cf6',
  },
  loginButton: {
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 20,
    marginTop: 10,
    shadowColor: '#A33CFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 8,
  },
  loginButtonGradient: {
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 25,
  },
  loginButtonText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#A6A6C3',
    textAlign: 'center',
    marginBottom: 15,
  },
  createAccountText: {
    fontSize: 14,
    color: '#A6A6C3',
    textAlign: 'center',
  },
  socialSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleIconOnly: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 30,
    borderColor: '#200F7D',
  },
  socialLogo: {
    width: 70,
    height: 70,
  },
});

export default UmangLoginScreen;