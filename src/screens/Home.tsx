import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
} from 'react-native';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import fontFamilies from '../fonts/font';
import SearchBar from '../components/SearchBar';
import { string } from '../constants/string';
import ProductCard from '../components/ProductCard';
import FilterModal from '../components/FilterModal';
import { useNavigation } from '@react-navigation/native';
import { icon } from '../assets/icon/icon';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';

type ProductItem = {
  id: number;
  imageUrl: string;
  itemName: string;
  itemPrice: string;
  restaurantName: string;
};
interface RestaurantType {}
interface homeProps {
  item: ProductItem;
  itemName: string;
}
const Home: React.FC<homeProps> = () => {
  const navigation = useNavigation<any>();

  const [product, setProduct] = useState<ProductItem[]>([]);
  const [search, setSearch] = useState('');
  const [visible, setVisible] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] =
    useState<RestaurantType | null>(null);
  const filteredData = product?.filter(item => {
    const matchSearch =
      item.itemName?.toLowerCase().includes(search.toLowerCase()) ||
      item.restaurantName?.toLowerCase().includes(search.toLowerCase());

    const matchRestaurant = selectedRestaurant
      ? selectedRestaurant.includes(item.restaurantName)
      : true;

    return matchSearch && matchRestaurant;
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          'https://fakerestaurantapi.runasp.net/api/Restaurant/items',
        );
        setProduct(response.data || []);
      } catch (error) {
        console.error('API Error:', error);
      }
    };
    fetchProduct();
  }, []);

  // eslint-disable-next-line react/no-unstable-nested-components
  const EmptyListMessage = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {selectedRestaurant
          ? `No items for ${selectedRestaurant}`
          : 'No items available.'}
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView showsVerticalScrollIndicator={false}>
          <SearchBar
            searchText={search}
            setSearchText={setSearch}
            onClose={() => setVisible(true)}
          />

          {selectedRestaurant && (
            <View style={styles.filterTag}>
              <Text style={styles.filterText}>{selectedRestaurant}</Text>

              <TouchableOpacity onPress={() => setSelectedRestaurant(null)}>
                <Image source={icon.cancel} style={styles.icon} />
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.arivableContainer}>
            <View>
              <Text style={styles.title}>{string.home.title}</Text>
              <Text style={styles.subTitle}>{string.home.subTitle}</Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('All Product', { data: filteredData })
              }
            >
              <Text style={styles.seeAll}>{string.home.seeAll}</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={filteredData}
            keyExtractor={(item, index) =>
              item.id ? item.id.toString() : index.toString()
            }
            renderItem={({ item }) => (
              <ProductCard item={item} type="horizontal" />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />

          <View style={styles.arivableContainer}>
            <View>
              <Text style={styles.title}>{string.home.bookingRestaurant}</Text>
            </View>
          </View>

          <FlatList
            data={filteredData}
            keyExtractor={(item, index) =>
              item.id ? item.id.toString() : index.toString()
            }
            renderItem={({ item }) => (
              <ProductCard item={item} type="vertical" />
            )}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.gridList}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={EmptyListMessage}
          />

          <FilterModal
            visible={visible}
            setVisible={setVisible}
            onApply={restaurantName => {
              setSelectedRestaurant(restaurantName);
              setVisible(false);
            }}
          />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Home;

const styles = StyleSheet.create({
  arivableContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: RHeight(30),
    marginHorizontal: RWidth(24),
  },

  title: {
    fontFamily: fontFamilies.poppins.medium,
    fontSize: RFont(16),
    color: '#1B1B1B',
    marginBottom: RHeight(6),
  },

  subTitle: {
    fontFamily: fontFamilies.poppins.Regular,
    fontSize: RFont(12),
    color: '#6B7280',
  },

  seeAll: {
    color: '#009944',
    fontFamily: fontFamilies.poppins.Regular,
    fontSize: RFont(14),
  },

  horizontalList: {
    gap: RWidth(16),
    paddingHorizontal: RWidth(24),
    marginTop: RHeight(20),
  },

  gridList: {
    paddingHorizontal: RWidth(24),
    marginTop: RHeight(20),
  },

  columnWrapper: {
    gap: RWidth(16),
    marginBottom: RWidth(16),
  },

  filterTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00994420',
    marginHorizontal: RWidth(24),
    marginTop: RHeight(10),
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },

  filterText: {
    color: '#009944',
    fontSize: RFont(12),
    marginRight: 8,
  },

  clearText: {
    color: '#009944',
    fontSize: 16,
    fontWeight: 'bold',
  },

  emptyContainer: {
    padding: 20,
  },

  emptyText: {
    textAlign: 'center',
    color: '#009944',
  },
  icon: {
    height: RWidth(15),
    width: RWidth(15),
  },
});
