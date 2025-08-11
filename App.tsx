/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {StyleSheet, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MagicMenuIndicator from './screens/BottomTab';
import CallAppUI from './screens/HomeScreen';
import Massage from './screens/ChatScreen';
import Setting from './screens/Setting';
import Language from './screens/Language';
import EditProfile from './screens/EditProfile';
import Wallet from './screens/Wallet';
import Earning from './screens/Earning';
import SelectLanguage from './screens/SelectLanguage';
import HelpAndSupport from './screens/HelpAndSupport';
import RechargeHistreoy from './screens/RechargeHistreoy';
import Level from './screens/Level';
import Frame from './screens/Frame';
import Rules from './screens/Rules';
import Blacklist from './screens/Blacklist';
import UmangLoginScreen from './screens/UmangLoginScreen';
import PrivacyPolicy from './screens/PrivacyPolicy';
import RefundPolicy from './screens/RefundPolicy';
import TermOfUse from './screens/TermOfUse';
import AboutUs from './screens/AboutUs';
import ContactUs from './screens/ContactUs';
import Withdrawal from './screens/Withdrawal';
import Kyc from './screens/Kyc';
import IdManage from './screens/IdManage';
import Ranking from './screens/Ranking';
import GenderSelectionScreen from './screens/GenderSelection';
import ProfileScreen from './screens/Profile';

const Stack = createNativeStackNavigator();
function App() {
  

  return (
    <View style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator  >
        <Stack.Screen  name="UmangLoginScreen"   component={UmangLoginScreen}   options={{headerShown: false}}/>
        <Stack.Screen  name="GenderSelectionScreen"   component={GenderSelectionScreen}   options={{headerShown: false}}/>
         <Stack.Screen  name="SelectLanguage"   component={SelectLanguage}   options={{headerShown: false}}/>
          <Stack.Screen  name="HomeScreen"   component={CallAppUI}   options={{headerShown: false}}/>
          <Stack.Screen  name="BottomTab"   component={MagicMenuIndicator}   options={{headerShown: false}}/>
          <Stack.Screen  name="Massage"   component={Massage}   options={{headerShown: false}}/>
          <Stack.Screen  name="ProfileScreen"   component={ProfileScreen}   options={{headerShown: false}}/>
          <Stack.Screen  name="Wallet"   component={Wallet}   options={{headerShown: false}}/>
          {/* Optional extra screens */}
          <Stack.Screen  name="Setting"   component={Setting}   options={{headerShown: false}}/>
          <Stack.Screen  name="Language"   component={Language}   options={{headerShown: false}}/>
          <Stack.Screen  name="EditProfile"   component={EditProfile}   options={{headerShown: false}}/>
          {/* <Stack.Screen  name="Earning"   component={Earning}   options={{headerShown: false}}/> */}
          <Stack.Screen  name="HelpAndSupport"   component={HelpAndSupport}   options={{headerShown: false}}/>
          <Stack.Screen  name="RechargeHistreoy"   component={RechargeHistreoy}   options={{headerShown: false}}/>
          <Stack.Screen  name="Level"   component={Level}   options={{headerShown: false}}/>
          <Stack.Screen  name="Frame"   component={Frame}   options={{headerShown: false}}/>
          <Stack.Screen  name="Rules"   component={Rules}   options={{headerShown: false}}/>
          <Stack.Screen  name="Blacklist"   component={Blacklist}   options={{headerShown: false}}/>


          <Stack.Screen  name="PrivacyPolicy"   component={PrivacyPolicy}   options={{headerShown: false}}/>
          <Stack.Screen  name="RefundPolicy"   component={RefundPolicy}   options={{headerShown: false}}/>
          <Stack.Screen  name="TermOfUse"   component={TermOfUse}   options={{headerShown: false}}/>
          <Stack.Screen  name="AboutUs"   component={AboutUs}   options={{headerShown: false}}/>
          <Stack.Screen  name="ContactUs"   component={ContactUs}   options={{headerShown: false}}/>


          <Stack.Screen  name="Withdrawal"   component={Withdrawal}   options={{headerShown: false}}/>
          <Stack.Screen  name="Kyc"   component={Kyc}   options={{headerShown: false}}/>
          <Stack.Screen  name="IdManage"   component={IdManage}   options={{headerShown: false}}/>
          <Stack.Screen  name="Ranking"   component={Ranking}   options={{headerShown: false}}/>
      
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
