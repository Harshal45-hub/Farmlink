import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { useFarmer, MarketItem } from './FarmerContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type MarketScreenProps = {
  navigation: any; // keep any for react-navigation NavigationProp if not available
};

const MarketScreen: React.FC<MarketScreenProps> = ({ navigation }) => {
  const { marketData, acceptOrder } = useFarmer();
  const [selectedCrop, setSelectedCrop] = useState<MarketItem | null>(null);
  const [quantity, setQuantity] = useState<string>('');
  const [showOrderModal, setShowOrderModal] = useState<boolean>(false);

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'high': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'low': return '#F44336';
      default: return '#666';
    }
  };

  const handleAcceptOrder = (crop: MarketItem) => {
    setSelectedCrop(crop);
    setShowOrderModal(true);
  };

  const confirmOrder = () => {
    if (quantity && selectedCrop) {
      acceptOrder(selectedCrop.crop, parseInt(quantity));
      setShowOrderModal(false);
      setQuantity('');
      setSelectedCrop(null);
      navigation.navigate('Orders');
    }
  };

  const MarketCard: React.FC<{ item: MarketItem }> = ({ item }) => (
    <View style={styles.marketCard}>
      <View style={styles.cropHeader}>
        <View style={styles.cropInfo}>
          <Text style={styles.cropIcon}>{getCropIcon(item.crop)}</Text>
          <View>
            <Text style={styles.cropName}>{item.crop}</Text>
            <Text style={styles.quality}>Quality: {item.quality}</Text>
          </View>
        </View>
        <View style={[styles.trendIndicator, { backgroundColor: getTrendColor(item.trend) }]}>
          <Icon name="trending-up" size={16} color="white" />
          <Text style={styles.trendText}>{item.trend.toUpperCase()}</Text>
        </View>
      </View>
      
      <View style={styles.priceRow}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>₹{item.price}/kg</Text>
        </View>
        <View>
          <Text style={styles.priceLabel}>Demand</Text>
          <Text style={styles.demand}>{item.demand} kg</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.acceptButton}
        onPress={() => handleAcceptOrder(item)}
      >
        <Icon name="check-circle" size={20} color="white" />
        <Text style={styles.acceptButtonText}>ACCEPT ORDER</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>📈 Today's Market Demand</Text>
          <Text style={styles.subtitle}>Real-time prices from Mumbai markets</Text>
        </View>
        
        {marketData.map((item) => (
          <MarketCard key={item.id} item={item} />
        ))}
      </ScrollView>

      {/* Order Acceptance Modal */}
      <Modal visible={showOrderModal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Accept Order</Text>
            
            {selectedCrop && (
              <>
                <View style={styles.cropSummary}>
                  <Text style={styles.cropSummaryIcon}>{getCropIcon(selectedCrop.crop)}</Text>
                  <View>
                    <Text style={styles.cropSummaryName}>{selectedCrop.crop}</Text>
                    <Text style={styles.cropSummaryPrice}>₹{selectedCrop.price}/kg</Text>
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Quantity (kg)</Text>
                  <View style={styles.quantityInput}>
                    <TextInput
                      style={styles.quantityTextInput}
                      value={quantity}
                      onChangeText={setQuantity}
                      placeholder="Enter quantity"
                      keyboardType="numeric"
                    />
                    <Text style={styles.kgText}>kg</Text>
                  </View>
                </View>

                <View style={styles.calculationBox}>
                  <Text style={styles.calculationText}>
                    Estimated Earnings: ₹{quantity ? selectedCrop.price * parseInt(quantity) : 0}
                  </Text>
                </View>

                <View style={styles.modalButtons}>
                  <TouchableOpacity 
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setShowOrderModal(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.modalButton, styles.confirmButton]}
                    onPress={confirmOrder}
                  >
                    <Text style={styles.confirmButtonText}>Confirm Order</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const getCropIcon = (crop: string) => {
  const icons = {
    'Tomatoes': '🍅',
    'Onions': '🧅',
    'Potatoes': '🥔',
  };
  return icons[crop as keyof typeof icons] || '🌱';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 16,
    backgroundColor: 'white',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  marketCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cropIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  cropName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  quality: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  trendIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  priceLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  demand: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  acceptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
  },
  acceptButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  cropSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  cropSummaryIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  cropSummaryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cropSummaryPrice: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '600',
    marginTop: 4,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  quantityInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  quantityTextInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },
  kgText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
  },
  calculationBox: {
    backgroundColor: '#E8F5E8',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  calculationText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  confirmButton: {
    backgroundColor: '#2E7D32',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '600',
  },
  confirmButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default MarketScreen;