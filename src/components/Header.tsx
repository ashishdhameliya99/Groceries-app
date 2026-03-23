import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { icon } from '../assets/icon/icon';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import { useNavigation } from '@react-navigation/native';
import fontFamilies from '../fonts/font';

interface headerProps {
  text: string;
}
const Header: React.FC<headerProps> = ({ text }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        style={styles.headerRow}
        onPress={() => navigation.goBack()}
      >
        <Image source={icon.back} style={styles.headerIcon} />
        <Text style={styles.headerText}>{text}</Text>
        <Text />
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#009944',
    marginBottom: RHeight(54),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerIcon: {
    marginLeft: RWidth(20),
  },
  headerText: {
    color: '#ffffff',
    fontSize: RFont(24),
    paddingRight: RWidth(40),
    fontFamily: fontFamilies.poppins.Regular,
  },
});
export default Header;
