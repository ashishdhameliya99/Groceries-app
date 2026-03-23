import { useNavigation, useRoute } from '@react-navigation/native';

import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';
import { icon } from '../assets/icon/icon';

const Details = () => {
  const route = useRoute();
  const { product } = route.params as { product: any };
  const navigation = useNavigation<any>();
  console.log('data===', product);
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{product.itemName}</Text>
        <View style={styles.restaurantRow}>
          <Image source={icon.map} />
          <Text style={styles.subTitle}>{product.restaurantName}</Text>
        </View>
        <Image source={{ uri: product.imageUrl }} style={styles.image} />
        <View style={styles.detailContainer}>
          <View style={styles.timeContainer}>
            <View style={styles.timeRow}>
              <Image source={icon.whatch} />
              <Text style={styles.subTitle}>Open today</Text>
            </View>
            <Text style={styles.timeText}>10:00 AM - 12:00 PM</Text>
          </View>
          <View style={{ marginTop: RHeight(15) }}>
            <TouchableOpacity style={styles.buttonDirection}>
              <Image source={icon.direction} />
              <Text style={styles.directionText}>Visit the Restaurant</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.itemDescription}>{product.itemDescription}</Text>
      </View>
      <TouchableOpacity
        style={styles.btnContainer}
        onPress={() => navigation.navigate('Cart', { data: product })}
      >
        <Text style={styles.text}>Order Now</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: RWidth(24),
  },
  card: {
    height: RHeight(400),
    backgroundColor: '#ffffff',
    paddingTop: RHeight(20),
    paddingHorizontal: RWidth(20),
    marginTop: RHeight(32),
    borderRadius: RWidth(12),
  },
  image: {
    height: RHeight(180),
    resizeMode: 'stretch',
    borderRadius: RWidth(12),
    marginTop: RHeight(24),
  },
  title: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(16),
  },
  subTitle: {
    color: '#838383',
    fontFamily: fontFamilies.poppins.Regular,
    fontSize: RFont(14),
  },
  restaurantRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: RHeight(15),
    alignItems: 'center',
  },
  timeRow: {
    flexDirection: 'row',
    marginTop: RHeight(15),
    alignItems: 'center',
    gap: 5,
  },

  timeText: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(12),
  },
  buttonDirection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  directionText: {
    color: '#2C8DFF',
  },
  btnContainer: {
    marginTop: RHeight(300),
    borderRadius: RWidth(12),
    backgroundColor: '#009944',
  },
  text: {
    paddingVertical: RHeight(12),
    textAlign: 'center',
    color: '#ffffff',
    fontSize: RFont(16),
    fontFamily: fontFamilies.poppins.medium,
  },
  timeContainer: {},
  itemDescription: {
    marginTop: RHeight(10),
    color: '#838383',
  },
  detailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
export default Details;
