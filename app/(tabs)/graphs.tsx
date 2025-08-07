import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

export default function GraphsScreen() {
  const [timeFilter, setTimeFilter] = useState('daily');
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();

  const [chartData, setChartData] = useState({
    labels: ['12AM', '4AM', '8AM', '12PM', '4PM', '8PM'],
    datasets: [{
      data: [220, 230, 225, 228, 222, 226],
    }],
  });

  useFocusEffect(
    useCallback(() => {
      // Simulate data loading
      setLoading(true);
      setTimeout(() => {
        setChartData({
          labels: ['12AM', '4AM', '8AM', '12PM', '4PM', '8PM'],
          datasets: [{
            data: [220, 230, 225, 228, 222, 226],
          }],
        });
        setLoading(false);
      }, 1000);
    }, [])
  );

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top }]}>
      <ThemedText style={styles.title}>Voltage Monitoring</ThemedText>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <LineChart
          data={chartData}
          width={Dimensions.get('window').width - 32}
          height={220}
          chartConfig={{
            backgroundColor: '#ffffff',
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForLabels: {
              fontSize: 12,
            },
          }}
          style={styles.chart}
          bezier
          withInnerLines={false}
          withOuterLines={true}
          withVerticalLines={false}
          withHorizontalLines={true}
          fromZero={true}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
    elevation: 3,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
