import { StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';

interface inputProps {
  label: string;
  placeholder?: string;
  type?: string;
  onChangeText: (text: string) => void;
  value: string;
}
const InputText: React.FC<inputProps> = ({
  label,
  placeholder,
  type,
  onChangeText,
  value,
}) => {
  return (
    <View style={[styles.inputContainer]}>
      <Text style={styles.labelText}>{label}</Text>
      {type === 'password' ? (
        <>
          <TextInput
            placeholder={placeholder}
            placeholderTextColor={'#838383'}
            style={styles.input}
            secureTextEntry
            onChangeText={onChangeText}
            value={value}
          />
        </>
      ) : (
        <>
          <TextInput
            placeholder={placeholder}
            placeholderTextColor={'#838383'}
            style={styles.input}
            onChangeText={onChangeText}
            value={value}
          />
        </>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  inputContainer: {
    paddingHorizontal: RWidth(24),
    gap: RHeight(14),
    marginBottom: RHeight(10),
  },
  input: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingVertical: RHeight(14),
    paddingHorizontal: RWidth(16),
    borderRadius: RWidth(12),
    fontSize: RFont(14),
  },
  labelText: {
    fontSize: RFont(16),
    fontFamily: fontFamilies.poppins.Regular,
  },
});
export default InputText;
