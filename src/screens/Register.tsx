import { StyleSheet, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import { string } from '../constants/string';
import TextBox from '../components/InputText';
import Button from '../components/Button';
import ButtonIcon from '../components/ButtonIcon';
import { icon } from '../assets/icon/icon';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import fontFamilies from '../fonts/font';

interface registerProps {
  email?: string[];
  password: string;
  confirmPassword: string;
}
const Register: React.FC<registerProps> = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState({});

  const validate = () => {
    let valid = true;
    let tempErrors = {};

    if (!email.trim()) {
      tempErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Enter valid email';
      valid = false;
    }

    if (!password.trim()) {
      tempErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      tempErrors.password = 'Min 6 characters required';
      valid = false;
    }
    if (!confirmPassword.trim()) {
      tempErrors.confirmPassword = 'Confirm password required';
      valid = false;
    } else if (confirmPassword !== password) {
      tempErrors.confirmPassword = 'Passwords do not match';
      valid = false;
    }

    setErrors(tempErrors);
    return valid;
  };

  const Login = () => {
    if (validate()) {
      console.log('Register Success:', {
        email,
        password,
      });
      navigation.navigate('Login');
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
          type="email"
          required
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}
        <TextBox
          placeholder={string.login.passwordPlaceholder}
          label={'Password'}
          value={password}
          onChangeText={setPassword}
          required
          type={'password'}
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        <TextBox
          placeholder={string.login.confirmPwd}
          label={'Confirm Password'}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          required
          type={'password'}
        />
        {errors.confirmPassword && (
          <Text style={styles.error}>{errors.confirmPassword}</Text>
        )}
        <Button text={'Register'} onClick={Login} onPress={Login} />
        <View style={styles.lineContainer}>
          <View style={styles.firstLine} />
          <View>
            <Text style={styles.lineText}>Or</Text>
          </View>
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
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: RHeight(32),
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
  },
  line: {
    marginVertical: RHeight(51),
    borderWidth: 0.5,
    borderColor: '#D9D9D9',
    marginHorizontal: RWidth(24),
  },
  iconContainer: {
    gap: RHeight(20),
  },
  registerText: {
    color: '#838383',
    textAlign: 'center',
  },
  registerLinkText: {
    color: '#007DFC',
    textAlignVertical: 'center',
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
  error: {
    color: 'red',
    marginHorizontal: RWidth(24),
    marginBottom: RHeight(22),
    fontSize: RFont(12),
  },
});
export default Register;
