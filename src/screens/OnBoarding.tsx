import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { image } from '../assets/image/image';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';
import { string } from '../constants/string';
import { useNavigation } from '@react-navigation/native';
const OnBoarding = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <Image source={image.firstImage} style={styles.image} />
      <Text style={styles.title}>{string.onBoarding.titleText}</Text>
      <Text style={styles.subTitle}>{string.onBoarding.subTitle}</Text>
      <TouchableOpacity
        style={styles.getStarted}
        onPress={() => navigation.navigate('LoginSignUp')}
      >
        <Text style={styles.btnText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {},
  image: {
    height: RHeight(428),
    width: RHeight(428),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: RFont(24),
    textAlign: 'center',
    fontFamily: fontFamilies.poppins.medium,
    color: '#000000',
    marginTop: RHeight(28),
  },
  subTitle: {
    marginTop: RHeight(30),
    textAlign: 'center',
    marginHorizontal: RWidth(74),
    color: '#A9A9A9',
    fontSize: RFont(14),
    fontFamily: fontFamilies.poppins.Regular,
  },
  getStarted: {
    alignItems: 'center',
    marginTop: RHeight(54),
    backgroundColor: '#009944',
    marginHorizontal: RWidth(24),
    borderRadius: RWidth(15),
  },
  btnText: {
    paddingVertical: RHeight(19),
    paddingHorizontal: RWidth(144),
    color: '#FFFFFF',
    fontSize: RFont(16),
    fontFamily: fontFamilies.poppins.medium,
  },
});
export default OnBoarding;
