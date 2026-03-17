import React from 'react';
import { View, Text } from 'react-native';

function MapViewWeb({ style, children, ...props }: any) {
  return (
    <View style={[{ backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center' }, style]}>
      <Text style={{ color: '#6366F1', fontSize: 28, marginBottom: 8 }}>🗺️</Text>
      <Text style={{ color: '#94A3B8', fontWeight: '600', fontSize: 14 }}>Map View</Text>
      <Text style={{ color: '#64748B', fontSize: 12, marginTop: 4 }}>Available on mobile</Text>
    </View>
  );
}

function MarkerWeb({ children }: any) {
  return null;
}

export default MapViewWeb;
export const PROVIDER_GOOGLE = 'google';
export const Marker = MarkerWeb;
export type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};
