import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';

type Props = {
  text: String;
  onPress?(): void;
};
const Button = ({ text, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.btnContainer}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnContainer: {
    borderRadius: RWidth(12),
    borderWidth: 1,
    borderColor: '#009944',
    marginHorizontal: RWidth(24),
    marginVertical: RWidth(24),
  },
  text: {
    paddingVertical: RHeight(12),
    paddingHorizontal: RWidth(30),
    textAlign: 'center',
    fontSize: RFont(16),
    color: '#009944',
    fontFamily: fontFamilies.poppins.medium,
  },
});

export default Button;
