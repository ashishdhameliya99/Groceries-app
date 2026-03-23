import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';

interface buttonIconProps {
  text: string;
  iconSource: any;
}
const ButtonIcon: React.FC<buttonIconProps> = ({ text, iconSource }) => {
  return (
    <TouchableOpacity style={styles.iconContainer}>
      <Image source={iconSource} />
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  iconContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#EDEDED',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: RWidth(12),
    marginHorizontal: RWidth(24),
  },
  text: {
    paddingVertical: RHeight(12),
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(16),
  },
});
export default ButtonIcon;
