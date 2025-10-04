import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useFarmer, Order } from './FarmerContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type HomeScreenProps = {
  navigation: any;
};

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { farmer, orders } = useFarmer();

  const StatBox: React.FC<{ value: React.ReactNode; label: string; icon: string; color?: string }> = ({ value, label, icon, color = '#2E7D32' }) => (
    <View style={styles.statBox}>
      <Icon name={icon} size={24} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const QuickAction: React.FC<{ icon: string; title: string; onPress: () => void; color?: string }> = ({ icon, title, onPress, color = '#2E7D32' }) => (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
      <View style={[styles.actionIcon, { backgroundColor: color + '20' }]}>
        <Icon name={icon} size={24} color={color} />
      </View>
      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <View style={[styles.card, styles.welcomeCard]}>
        <View style={styles.welcomeHeader}>
          <View>
            <Text style={styles.welcomeText}>👋 Welcome back,</Text>
            <Text style={styles.farmerName}>{farmer.name}</Text>
          </View>
          <View style={styles.ratingBadge}>
            <Icon name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>{farmer.rating}</Text>
          </View>
        </View>
        
        <View style={styles.alertBox}>
          <Icon name="weather-pouring" size={20} color="#FF9800" />
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Weather Alert!</Text>
            <Text style={styles.alertText}>Rain expected tomorrow</Text>
          </View>
        </View>

        <View style={styles.earningsBox}>
          <Text style={styles.earningsLabel}>This Month's Earnings</Text>
          <Text style={styles.earningsAmount}>₹{farmer.balance.toLocaleString()}</Text>
        </View>
      </View>

      {/* Stats Section */}
      <Text style={styles.sectionTitle}>Your Farming Status</Text>
      <View style={styles.statsContainer}>
        <StatBox value={orders.length} label="Total Orders" icon="package-variant" />
        <StatBox value={orders.filter(o => o.status !== 'delivered').length} label="Active" icon="clock-outline" color="#FF9800" />
        <StatBox value={`₹${farmer.balance}`} label="Earnings" icon="currency-inr" color="#4CAF50" />
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsContainer}>
        <QuickAction 
          icon="chart-line" 
          title="Market Prices" 
          onPress={() => navigation.navigate('Market')}
        />
        <QuickAction 
          icon="package-variant" 
          title="My Orders" 
          onPress={() => navigation.navigate('Orders')}
          color="#2196F3"
        />
        <QuickAction 
          icon="truck-delivery" 
          title="Schedule Pickup" 
          onPress={() => navigation.navigate('Orders')}
          color="#FF9800"
        />
        <QuickAction 
          icon="currency-inr" 
          title="Earnings" 
          onPress={() => navigation.navigate('Earnings')}
          color="#4CAF50"
        />
      </View>

      {/* Recent Activity */}
      <Text style={styles.sectionTitle}>Recent Activity</Text>
      <View style={styles.card}>
        {orders.slice(0, 2).map((order) => (
          <View key={order.id} style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <Icon name="package-variant" size={20} color="#2E7D32" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>
                {order.crop} - {order.quantity}kg
              </Text>
              <Text style={styles.activitySubtitle}>
                {order.buyer} • {order.deliveryTime}
              </Text>
            </View>
            <View style={[
              styles.statusBadge, 
              { backgroundColor: order.status === 'ready' ? '#4CAF50' : '#FF9800' }
            ]}>
              <Text style={styles.statusText}>
                {order.status === 'ready' ? 'Ready' : 'Preparing'}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  card: {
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
  welcomeCard: {
    backgroundColor: '#E8F5E8',
    marginTop: 16,
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
  },
  farmerName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 4,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    marginLeft: 4,
    fontWeight: 'bold',
    color: '#333',
  },
  alertBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  alertContent: {
    marginLeft: 12,
    flex: 1,
  },
  alertTitle: {
    fontWeight: 'bold',
    color: '#FF9800',
    fontSize: 14,
  },
  alertText: {
    color: '#FF9800',
    fontSize: 12,
    marginTop: 2,
  },
  earningsBox: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  earningsLabel: {
    fontSize: 14,
    color: '#666',
  },
  earningsAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  quickAction: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  activitySubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default HomeScreen;