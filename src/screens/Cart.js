import { useNavigation, useRoute } from '@react-navigation/native';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';
import fontFamilies from '../fonts/font';
import { icon } from '../assets/icon/icon';
import { useEffect, useState } from 'react';
import { string } from '../constants/string';
import Button from '../components/Button';
import PrimaryButton from '../components/PrimaryButton';
const Cart = ({ onQuantityChange }) => {
  const route = useRoute();
  const { data } = route.params;
  const navigation = useNavigation();
  const [quantity, setQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(data.itemPrice);
  const deliveryFee = 50;
  const discount = 5.5;
  const FinalPrice = totalPrice - deliveryFee + discount;
  console.log(FinalPrice);
  console.log('Price:', data.itemPrice);
  useEffect(() => {
    setTotalPrice(
      (quantity * data.itemPrice + deliveryFee - discount).toFixed(2),
    );
  }, [quantity, data.itemPrice]);
  console.log('total price:', totalPrice);

  const handlePlus = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    if (onQuantityChange) onQuantityChange(newQty);
  };

  const handleMinus = () => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      if (onQuantityChange) onQuantityChange(newQty);
    }
    console.log(quantity);
  };
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: data.imageUrl }} style={styles.image} />
        <View style={styles.rightContainer}>
          <Text style={styles.title}>{data.itemName}</Text>
          <View style={styles.titleRow}>
            <Image source={icon.ruppes} style={styles.icon} />
            <Text style={styles.price}>{data.itemPrice}</Text>
          </View>
        </View>
        <View style={styles.priceContainer}>
          <TouchableOpacity onPress={handleMinus} disable={quantity === 1}>
            <Image source={icon.minus} style={styles.icon} />
          </TouchableOpacity>
          <Text>{quantity}</Text>
          <TouchableOpacity onPress={handlePlus}>
            <Image source={icon.plus} style={styles.icon} />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        style={styles.addFood}
        onPress={() => navigation.popTo('Homepage')}
      >
        <Image source={icon.plusBlack} style={styles.icon} />
        <Text style={styles.addFoodText}>Add Food</Text>
      </TouchableOpacity>
      <View style={styles.line} />
      <View style={styles.priceMenuContainer}>
        <Text style={styles.titleBil}>{string.card.title}</Text>
        <View style={styles.promoCode}>
          <Image source={icon.code} />
          <Text style={styles.promoTitle}>{string.card.promoCode}</Text>
          <TouchableOpacity>
            <Image source={icon.rightIcon} />
          </TouchableOpacity>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.text}>{string.card.subTotal}</Text>
          <Text>{totalPrice}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.text}>{string.card.discount}</Text>
          <Text>-{discount}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.text}>{string.card.delivery}</Text>
          <Text>{deliveryFee}</Text>
        </View>
        <View style={styles.dashedLine} />
        <View style={styles.priceRow}>
          <Text style={styles.textFinal}>{string.card.total}</Text>
          <Text style={styles.finalPrice}>{totalPrice}</Text>
        </View>
        <View style={styles.btnRow}>
          <Button
            text={'Add item'}
            onPress={() => navigation.popTo('Homepage')}
          />
          <PrimaryButton text={'Checkout'} />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: RWidth(20),
    paddingTop: RHeight(24),
    backgroundColor: '#ffffff',
  },
  card: {
    flexDirection: 'row',
    height: RHeight(100),
    backgroundColor: '#FFFFFF',
    borderRadius: RWidth(10),
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
  image: {
    resizeMode: 'cover',
    height: RWidth(70),
    width: RWidth(70),
    borderRadius: RWidth(10),
    marginLeft: RWidth(8),
    marginTop: RHeight(14),
  },
  rightContainer: {
    marginLeft: RWidth(12),
    marginTop: RHeight(10),
  },
  title: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(16),
  },
  price: {
    fontFamily: fontFamilies.poppins.Regular,
    fontSize: RFont(16),
  },
  priceContainer: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    padding: 10,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  icon: {
    height: RWidth(20),
    width: RWidth(20),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    marginTop: RHeight(24),
  },
  addFoodText: {
    paddingVertical: RHeight(15),
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(14),
    color: '#838383',
  },
  addFood: {
    borderWidth: 1,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderColor: '#D2D2D2',
    borderRadius: RWidth(12),
    marginTop: RHeight(24),
    paddingHorizontal: RWidth(24),
    gap: RWidth(12),
  },
  titleBil: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(16),
    marginTop: RHeight(24),
  },
  promoCode: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    backgroundColor: '#EDEDED',
    paddingVertical: RHeight(17),
    paddingHorizontal: RWidth(17),
    alignItems: 'center',
    borderRadius: RWidth(20),
    marginTop: RHeight(16),
  },
  promoTitle: {
    color: '#838383',
    paddingLeft: RWidth(14),
    paddingRight: RWidth(140),
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: RHeight(21),
  },
  text: {
    color: '#838383',
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(14),
  },
  dashedLine: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    marginTop: RHeight(24),
    borderStyle: 'dotted',
  },
  textFinal: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(16),
  },
  finalPrice: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(20),
    color: '#009944',
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: RHeight(25),
  },
  btnCart: {
    paddingVertical: RHeight(17),
    paddingHorizontal: RWidth(40),
    borderColor: '#009944',
    borderWidth: 1,
    borderRadius: RWidth(12),
  },
  btnText: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(16),
    color: '#009944',
  },
});
export default Cart;
