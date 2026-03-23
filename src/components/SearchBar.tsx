import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { icon } from '../assets/icon/icon';
import { string } from '../constants/string';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';

interface SearchBarProps {
  searchText: string;
  setSearchText: (text: string) => void;
  onClose: () => void;
}
const SearchBar: React.FC<SearchBarProps> = ({
  searchText,
  setSearchText,
  onClose,
}) => {
  return (
    <View style={styles.container}>
      <Image source={icon.search} style={styles.icon} />
      <TextInput
        placeholder={string.searchBar.placeholder}
        placeholderTextColor={'#838383'}
        value={searchText}
        onChangeText={setSearchText}
        style={styles.input}
        clearButtonMode="while-editing"
      />
      <TouchableOpacity onPress={onClose}>
        <Image source={icon.filter} style={styles.icon} />
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: RWidth(12),
    marginTop: RHeight(24),
    marginHorizontal: RWidth(24),
    paddingHorizontal: RWidth(14),
    borderWidth: 1,
    borderColor: '#F5F5F5',
  },
  input: {
    flex: 1,
    fontSize: RFont(14),
    fontFamily: fontFamilies.poppins.Regular,
    height: RHeight(40),
    paddingHorizontal: RWidth(21),
  },
  icon: {
    height: RHeight(18),
    width: RWidth(18),
    tintColor: '#000000A6',
  },
});
export default SearchBar;
