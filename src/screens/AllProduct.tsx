import { useRoute } from '@react-navigation/native';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import ProductCard from '../components/ProductCard';
import { RHeight, RWidth } from '../constants/responsiveUI';
import SearchBar from '../components/SearchBar';
import { useState } from 'react';

const AllProduct = () => {
  const route = useRoute();
  const [search, searchText] = useState('');
  const { data } = route?.params as { data: any };

  const matchSearch = data.filter((item: any) => {
    return (
      item.itemName?.toLowerCase().includes(search.toLowerCase()) ||
      item.restaurantName?.toLowerCase().includes(search.toLowerCase())
    );
  });
  // eslint-disable-next-line react/no-unstable-nested-components
  const EmptyListMessage = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No items available.</Text>
    </View>
  );
  return (
    <>
      <SearchBar searchText={search} setSearchText={searchText} />
      <FlatList
        data={matchSearch}
        renderItem={({ item }) => <ProductCard item={item} type="vertical" />}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{ gap: RWidth(16), marginBottom: RWidth(16) }}
        contentContainerStyle={{
          marginHorizontal: RWidth(24),
        }}
        style={{ marginTop: RHeight(20) }}
        ListEmptyComponent={EmptyListMessage}
      />
    </>
  );
};
const styles = StyleSheet.create({
  emptyContainer: {
    padding: RHeight(20),
  },

  emptyText: {
    textAlign: 'center',
    color: '#009944',
  },
});
export default AllProduct;
