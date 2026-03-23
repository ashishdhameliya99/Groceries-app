import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { TouchableOpacity, Image, StyleSheet } from 'react-native';

import OnBoarding from '../screens/OnBoarding';
import LoginSignUp from '../screens/LoginSignUp';
import Login from '../screens/Login';
import Forgot from '../screens/Forgot';
import Register from '../screens/Register';
import Otp from '../screens/Otp';
import Home from '../screens/Home';
import Details from '../screens/Details';
import AllProduct from '../screens/AllProduct';
import Cart from '../screens/Cart';

import { icon } from '../assets/icon/icon';
import { RFont, RWidth } from '../constants/responsiveUI';

export type RootStackParamList = {
  OnBoarding: undefined;
  LoginSignUp: undefined;
  Login: undefined;
  'Forgot Password': undefined;
  'Sign Up': undefined;
  'Verify OTP': undefined;
  Details: undefined;
  'All Product': undefined;
  Cart: undefined;
  Homepage: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const StackNavigation: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={({ navigation }) => ({
          headerStyle: {
            backgroundColor: '#009944',
          },
          headerTitleStyle: {
            fontSize: RFont(20),
          },
          headerTintColor: '#ffffff',

          // :white_check_mark: Back button
          // eslint-disable-next-line react/no-unstable-nested-components
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 15 }}
            >
              <Image source={icon.back} style={styles.icon} />
            </TouchableOpacity>
          ),
        })}
      >
        <Stack.Screen
          name="OnBoarding"
          component={OnBoarding}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="LoginSignUp"
          component={LoginSignUp}
          options={{ headerShown: false }}
        />

        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Forgot Password" component={Forgot} />
        <Stack.Screen name="Sign Up" component={Register} />
        <Stack.Screen name="Verify OTP" component={Otp} />
        <Stack.Screen name="Details" component={Details} />
        <Stack.Screen name="All Product" component={AllProduct} />
        <Stack.Screen name="Cart" component={Cart} />

        <Stack.Screen
          name="Homepage"
          component={Home}
          options={{
            // eslint-disable-next-line react/no-unstable-nested-components
            headerLeft: () => (
              <TouchableOpacity>
                <Image source={icon.menu} style={styles.homeIcon} />
              </TouchableOpacity>
            ),
            // eslint-disable-next-line react/no-unstable-nested-components
            headerRight: () => (
              <TouchableOpacity>
                <Image
                  source={icon.notification}
                  style={[styles.homeIcon, { marginRight: RWidth(24) }]}
                />
              </TouchableOpacity>
            ),
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  homeIcon: {
    width: RWidth(25),
    height: RWidth(25),
    marginLeft: RWidth(24),
  },
  icon: {
    width: RWidth(25),
    height: RWidth(25),
  },
});

export default StackNavigation;
