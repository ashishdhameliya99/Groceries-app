import { Image, StyleSheet, Text, View } from 'react-native';
import { icon } from '../assets/icon/icon';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import Button from '../components/Button';
import ButtonIcon from '../components/ButtonIcon';
import { string } from '../constants/string';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import fontFamilies from '../fonts/font';
import PrimaryButton from '../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
const LoginSignUp = () => {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.imageContainer}>
          <Image source={icon.logo} style={styles.logo} />
        </View>
        <View style={styles.btnContainer}>
          <Button
            text={string.loginSignUp.loginText}
            onPress={() => navigation.navigate('Login')}
          />
          <PrimaryButton
            text={string.loginSignUp.signUpText}
            onPress={() => navigation.navigate('Sign Up')}
          />
        </View>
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
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    height: RHeight(179),
    width: RWidth(144),
  },
  btnContainer: {
    marginTop: RHeight(74),
    gap: RHeight(20),
  },
  iconContainer: {
    gap: RHeight(20),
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
export default LoginSignUp;
