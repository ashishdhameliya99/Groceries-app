import { OtpInput } from 'react-native-otp-entry';

import { string } from '../constants/string';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';
import Button from '../components/Button';
import { useNavigation } from '@react-navigation/native';

interface otpProp {
  numberOfDigit: number;
  focusColor: string;
  theme: string;
}
const Otp: React.FC<otpProp> = () => {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.text}>{string.otp.text}</Text>
        <OtpInput
          numberOfDigits={6}
          focusColor="#009944"
          style={styles.otpContainer}
          theme={{
            containerStyle: styles.otpContainer,
          }}
        />
        <Button
          text={string.forgot.confirmText}
          onPress={() => navigation.navigate('Homepage')}
        />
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
    fontSize: RFont(14),
    fontFamily: fontFamilies.poppins.Regular,
    marginHorizontal: RWidth(24),
  },
  otpContainer: {
    paddingHorizontal: RWidth(24),
    marginTop: RHeight(30),
    marginBottom: RHeight(30),
  },
});

export default Otp;
