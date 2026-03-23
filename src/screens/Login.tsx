import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import fontFamilies from '../fonts/font';
import Button from '../components/Button';
import { icon } from '../assets/icon/icon';
import { string } from '../constants/string';
import TextBox from '../components/InputText';
import ButtonIcon from '../components/ButtonIcon';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';

const Login = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validate = () => {
    let isValid = true;

    if (!email.trim()) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Enter valid email');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Min 6 characters required');
      isValid = false;
    } else {
      setPasswordError('');
    }
    return isValid;
  };

  const handleLogin = () => {
    if (validate()) {
      navigation.navigate('Homepage');
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.loginContainer}>
        <TextBox
          placeholder={string.login.emailPlaceholder}
          label={'Email'}
          value={email}
          onChangeText={setEmail}
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

        <TextBox
          placeholder={string.login.passwordPlaceholder}
          label={'Password'}
          value={password}
          onChangeText={setPassword}
          type={'password'}
        />
        {passwordError ? (
          <Text style={styles.errorText}>{passwordError}</Text>
        ) : null}

        <View style={styles.checkMainRow}>
          <TouchableOpacity style={styles.checkRow}>
            <Image source={icon.check} />
            <Text style={[styles.forgetText, { color: '#000000' }]}>
              Remember me
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Forgot Password')}
          >
            <Text style={styles.forgetText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        <Button text={string.login.loginText} onPress={handleLogin} />

        <View style={styles.lineContainer}>
          <View style={styles.firstLine} />
          <Text style={styles.lineText}>Or</Text>
          <View style={styles.secondRow} />
        </View>

        <View style={styles.iconContainer}>
          <ButtonIcon
            text={string.loginSignUp.googleText}
            iconSource={icon.google}
          />
          <ButtonIcon
            text={string.loginSignUp.facebookText}
            iconSource={icon.facebook}
          />

          <Text style={styles.registerText}>
            Don’t have an account?{' '}
            <Text
              style={styles.registerLinkText}
              onPress={() => navigation.navigate('Sign Up')}
            >
              Register
            </Text>
          </Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Login;

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: RHeight(32),
  },

  errorText: {
    color: 'red',
    marginHorizontal: RWidth(24),
    marginBottom: RHeight(22),
    fontSize: RFont(12),
  },

  checkRow: {
    flexDirection: 'row',
    gap: 9,
  },

  checkMainRow: {
    paddingHorizontal: RWidth(24),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: RHeight(45),
  },

  forgetText: {
    color: '#838383',
    fontSize: RFont(12),
    fontFamily: fontFamilies.poppins.Regular,
  },

  iconContainer: {
    gap: RHeight(20),
  },
  registerText: {
    color: '#838383',
    textAlign: 'center',
    fontSize: RFont(14),
    fontFamily: fontFamilies.poppins.Regular,
  },
  registerLinkText: {
    color: '#007DFC',
    fontSize: RFont(14),
    fontFamily: fontFamilies.poppins.Regular,
  },

  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: RWidth(24),
    paddingVertical: RHeight(50),
  },

  firstLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#D9D9D9',
  },

  lineText: {
    width: 40,
    textAlign: 'center',
    color: '#838383',
    fontFamily: fontFamilies.poppins.Regular,
    fontSize: RFont(16),
  },

  secondRow: {
    flex: 1,
    height: 1,
    backgroundColor: '#D9D9D9',
  },
});
