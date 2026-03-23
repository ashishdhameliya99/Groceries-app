import axios from 'axios';
import React, { useEffect, useState } from 'react';

import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

import fontFamilies from '../fonts/font';
import { RFont, RHeight, RWidth } from '../constants/responsiveUI';

type ProductItem = {
  id: string;
  restaurantName: string;
};

interface FilterModalProps {
  visible: boolean;
  item: ProductItem;
  setVisible: (visible: boolean) => void;
  onApply: (selectedRestaurants: string[]) => void;
}

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  setVisible,
  onApply,
}) => {
  const [selected, setSelected] = useState<ProductItem[]>([]);
  const [product, setProduct] = useState<ProductItem[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          'https://fakerestaurantapi.runasp.net/api/Restaurant/items',
        );
        setProduct(response.data);
      } catch (error) {
        console.error('API error', error);
      }
    };
    fetchProduct();
  }, []);

  useEffect(() => {
    if (visible) {
      setSelected([]);
    }
  }, [visible]);
  const uniqueRestaurant = [
    ...new Set(product.map(item => item.restaurantName)),
  ];

  const restaurantData = uniqueRestaurant.map((name, index) => ({
    id: index.toString(),
    name,
  }));

  const toggleSelection = name => {
    if (selected.includes(name)) {
      setSelected(selected.filter(item => item !== name));
    } else {
      setSelected([...selected, name]);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Select Restaurants</Text>

          <FlatList
            data={restaurantData}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = selected.includes(item.name);

              return (
                <TouchableOpacity
                  style={[styles.item, isSelected && styles.selectedItem]}
                  onPress={() => toggleSelection(item.name)}
                >
                  <Text
                    style={[
                      styles.itemText,
                      { color: isSelected ? '#009944' : '#000' },
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={() => {
                setSelected([]);
                onApply([]);
                setVisible(false);
              }}
            >
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.applyBtn, { opacity: selected.length ? 1 : 0.5 }]}
              disabled={!selected.length}
              onPress={() => {
                onApply(selected);
                setVisible(false);
              }}
            >
              <Text style={styles.applyText}>Apply ({selected.length})</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default FilterModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'flex-end',
  },

  container: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '60%',
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  item: {
    paddingVertical: RHeight(12),
    paddingHorizontal: RWidth(10),
    borderBottomWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    columnGap: 10,
  },

  selectedItem: {
    backgroundColor: '#00994420',
    marginBottom: RHeight(10),
  },

  itemText: {
    fontSize: RFont(16),
    fontFamily: fontFamilies.poppins.Regular,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  resetBtn: {
    padding: RWidth(12),
  },

  resetText: {
    color: '#ff4545ff',
    fontSize: RFont(16),
  },

  applyBtn: {
    backgroundColor: '#009944',
    paddingHorizontal: RWidth(20),
    paddingVertical: RHeight(12),
    borderRadius: RWidth(8),
  },

  applyText: {
    color: '#ffffff',
    fontSize: RFont(16),
    fontFamily: fontFamilies.poppins.Regular,
  },
});
