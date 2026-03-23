import { StyleSheet, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { string } from '../constants/string';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import TextBox from '../components/InputText';
import Button from '../components/Button';
import fontFamilies from '../fonts/font';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const Forgot = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const navigation = useNavigation();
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
    console.log('data====', isValid);
    return isValid;
  };

  const handleLogin = () => {
    if (validate()) {
      navigation.navigate('Verify OTP');
    }
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.text}>{string.forgot.text}</Text>
        <TextBox
          placeholder={string.login.emailPlaceholder}
          label={'Email'}
          value={email}
          onChangeText={setEmail}
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
        <Button text={string.forgot.confirmText} onPress={handleLogin} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: RHeight(32),
  },
  text: {
    color: '#838383',
    paddingHorizontal: RWidth(24),
    marginBottom: RHeight(44),
    fontFamily: fontFamilies.poppins.Regular,
    fontSize: RFont(14),
  },
  errorText: {
    color: 'red',
    marginHorizontal: RWidth(24),
    marginBottom: RHeight(22),
    fontSize: RFont(12),
  },
});

export default Forgot;
