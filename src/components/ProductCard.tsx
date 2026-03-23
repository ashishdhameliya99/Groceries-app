import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';
import { icon } from '../assets/icon/icon';
import { useNavigation } from '@react-navigation/native';

type ProductItem = {
  imageUrl: string;
  itemName: string;
  itemPrice: string;
  restaurantName: string;
};
type Props = {
  item: ProductItem;
  type: 'horizontal' | 'vertical';
};

const ProductCard: React.FC<Props> = ({ item, type }) => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity
      style={type === 'horizontal' ? styles.card : styles.cardVertical}
      onPress={() => navigation.navigate('Details', { product: item })}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.titleRow}>
        <Text style={styles.title} ellipsizeMode="tail" numberOfLines={1}>
          {item.itemName}
        </Text>
        <Text style={styles.price}>{item.itemPrice}</Text>
      </View>
      <View style={styles.restaurantRow}>
        <Image source={icon.map} />
        <Text
          style={styles.restaurantName}
          ellipsizeMode="tail"
          numberOfLines={1}
        >
          {item.restaurantName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  card: {
    flex: 1,
    width: RWidth(160),
    backgroundColor: '#FFFFFF',
    paddingHorizontal: RWidth(8),
    paddingVertical: RWidth(8),
    borderRadius: RWidth(12),
  },
  cardVertical: {
    flex: 1,
    width: RWidth(160),
    backgroundColor: '#FFFFFF',
    paddingHorizontal: RWidth(8),
    paddingVertical: RWidth(8),
    borderRadius: RWidth(12),
  },
  image: {
    height: RHeight(120),
    resizeMode: 'cover',
    borderRadius: RWidth(12),
  },
  title: {
    fontSize: RFont(14),
    fontFamily: fontFamilies.poppins.medium,
  },
  price: {
    color: '#009944',
    fontFamily: fontFamilies.poppins.bold,
  },
  restaurantName: {
    color: '#6B7280',
    fontFamily: fontFamilies.poppins.Regular,
    fontSize: RFont(14),
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: RHeight(12),
    alignItems: 'center',
    flexWrap: 'nowrap',

    // gap: 20,
  },
  restaurantRow: {
    flexDirection: 'row',
    gap: 5,
    marginTop: RHeight(6),
    alignItems: 'center',
    // paddingHorizontal: RWidth(8),
  },
});
export default ProductCard;
