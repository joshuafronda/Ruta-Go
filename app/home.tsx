import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  Keyboard,
} from 'react-native';
import MapView, { PROVIDER_GOOGLE, Marker, Region } from '../components/MapView';
import { AnimatePresence, MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import AnimatedBackground from '../components/AnimatedBackground';
import ScreenWrapper from '../components/ScreenWrapper';
import FloatingNav from '../components/FloatingNav';
import GradientButton from '../components/GradientButton';
import { useTimeGreeting } from '../hooks/useTimeGreeting';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

// Philippines-centric map region
const PH_REGION: Region = {
  latitude: 12.8797,
  longitude: 121.7740,
  latitudeDelta: 12,
  longitudeDelta: 8,
};

// Philippine cities / places for local search suggestions
const PH_PLACES = [
  { id: '1', name: 'Batangas City', subtitle: 'Batangas, Philippines', lat: 13.7565, lng: 121.0583 },
  { id: '2', name: 'Lipa City', subtitle: 'Batangas, Philippines', lat: 13.9411, lng: 121.1600 },
  { id: '3', name: 'Tagaytay City', subtitle: 'Cavite, Philippines', lat: 14.1153, lng: 120.9621 },
  { id: '4', name: 'Manila', subtitle: 'NCR, Philippines', lat: 14.5995, lng: 120.9842 },
  { id: '5', name: 'Makati City', subtitle: 'NCR, Philippines', lat: 14.5547, lng: 121.0244 },
  { id: '6', name: 'Cebu City', subtitle: 'Cebu, Philippines', lat: 10.3157, lng: 123.8854 },
  { id: '7', name: 'Davao City', subtitle: 'Davao del Sur, Philippines', lat: 7.1907, lng: 125.4553 },
  { id: '8', name: 'Baguio City', subtitle: 'Benguet, Philippines', lat: 16.4023, lng: 120.5960 },
  { id: '9', name: 'Boracay', subtitle: 'Aklan, Philippines', lat: 11.9674, lng: 121.9248 },
  { id: '10', name: 'Palawan', subtitle: 'Philippines', lat: 9.8349, lng: 118.7384 },
  { id: '11', name: 'Quezon City', subtitle: 'NCR, Philippines', lat: 14.6760, lng: 121.0437 },
  { id: '12', name: 'Iloilo City', subtitle: 'Iloilo, Philippines', lat: 10.7202, lng: 122.5621 },
  { id: '13', name: 'Cagayan de Oro', subtitle: 'Misamis Oriental, Philippines', lat: 8.4542, lng: 124.6319 },
  { id: '14', name: 'Zamboanga City', subtitle: 'Zamboanga del Sur, Philippines', lat: 6.9214, lng: 122.0790 },
  { id: '15', name: 'San Fernando', subtitle: 'La Union, Philippines', lat: 16.6159, lng: 120.3168 },
];

interface Place {
  id: string;
  name: string;
  subtitle: string;
  lat: number;
  lng: number;
}

export default function HomeScreen() {
  const greeting = useTimeGreeting();
  const insets = useSafeAreaInsets();
  const mapRef = useRef<any>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Place[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedOrigin, setSelectedOrigin] = useState<Place | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<Place | null>(null);
  const [activeField, setActiveField] = useState<'origin' | 'destination' | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('Adventure');
  const [navIndex, setNavIndex] = useState(0);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    const filtered = PH_PLACES.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
  }, []);

  const handleSelectPlace = useCallback(
    (place: Place) => {
      if (activeField === 'origin') {
        setSelectedOrigin(place);
      } else {
        setSelectedDestination(place);
      }
      setSearchQuery('');
      setSearchResults([]);
      setActiveField(null);
      Keyboard.dismiss();

      // Animate map to selected place
      mapRef.current?.animateToRegion(
        {
          latitude: place.lat,
          longitude: place.lng,
          latitudeDelta: 0.3,
          longitudeDelta: 0.2,
        },
        800
      );
    },
    [activeField]
  );

  const handleFieldFocus = (field: 'origin' | 'destination') => {
    setActiveField(field);
    setIsSearchFocused(true);
    setSearchQuery(field === 'origin' ? selectedOrigin?.name ?? '' : selectedDestination?.name ?? '');
  };

  const handleGenerateStory = () => {
    if (!selectedOrigin || !selectedDestination) return;
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  const genres = ['Adventure', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'];
  const recentJourneys = [
    { id: 1, title: 'Manila to Batangas', duration: '2h 15m', genre: 'Mystery', icon: 'water' as const },
    { id: 2, title: 'Tagaytay Loop', duration: '1h 40m', genre: 'Adventure', icon: 'leaf' as const },
    { id: 3, title: 'Cebu City Drive', duration: '45m', genre: 'Sci-Fi', icon: 'business' as const },
  ];

  return (
    <View style={StyleSheet.absoluteFillObject}>
      {/* ── Full-bleed map ── */}
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        provider={PROVIDER_GOOGLE}
        initialRegion={PH_REGION}
        customMapStyle={mapStyle}
        showsUserLocation
        showsMyLocationButton={false}
      >
        {selectedOrigin && (
          <Marker
            coordinate={{ latitude: selectedOrigin.lat, longitude: selectedOrigin.lng }}
            title={selectedOrigin.name}
          >
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#6366F1', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'white' }}>
              <Ionicons name="navigate" size={16} color="white" />
            </View>
          </Marker>
        )}
        {selectedDestination && (
          <Marker
            coordinate={{ latitude: selectedDestination.lat, longitude: selectedDestination.lng }}
            title={selectedDestination.name}
          >
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#A855F7', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'white' }}>
              <Ionicons name="location" size={16} color="white" />
            </View>
          </Marker>
        )}
      </MapView>

      {/* ── Top gradient fade ── */}
      <LinearGradient
        colors={['rgba(3,4,19,0.85)', 'rgba(3,4,19,0.4)', 'transparent']}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 160 }}
      />

      {/* ── Bottom gradient fade ── */}
      <LinearGradient
        colors={['transparent', 'rgba(3,4,19,0.7)', 'rgba(3,4,19,0.98)']}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 500 }}
      />

      {/* ── Header ── */}
      <View style={{ position: 'absolute', top: insets.top + 12, left: 20, right: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: '600', letterSpacing: 2, textTransform: 'uppercase' }}>{greeting}</Text>
            <Text style={{ color: 'white', fontSize: 28, fontWeight: '800', letterSpacing: -1 }}>Plan Your Journey</Text>
          </View>
          <TouchableOpacity style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="person" size={20} color="rgba(255,255,255,0.8)" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Search Overlay (when search focused) ── */}
      <AnimatePresence>
        {isSearchFocused && (
          <MotiView
            key="search-overlay"
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={StyleSheet.absoluteFillObject}
          >
            <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFillObject} />
          </MotiView>
        )}
      </AnimatePresence>

      {/* ── Bottom Sheet Panel ── */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <View style={{ overflow: 'hidden', borderTopLeftRadius: 32, borderTopRightRadius: 32 }}>
          <BlurView intensity={70} tint="dark" style={{ padding: 24, paddingBottom: insets.bottom + 100 }}>
            <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.15)', alignSelf: 'center', marginBottom: 20 }} />

            {/* ── Route Inputs ── */}
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 16 }}>
              {/* Origin */}
              <TouchableOpacity
                onPress={() => handleFieldFocus('origin')}
                style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10 }}
              >
                <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(99,102,241,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#6366F1' }} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: '600', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 }}>From</Text>
                  <Text style={{ color: selectedOrigin ? 'white' : 'rgba(255,255,255,0.3)', fontSize: 16, fontWeight: '600' }}>
                    {selectedOrigin ? selectedOrigin.name : 'Select origin'}
                  </Text>
                </View>
                {selectedOrigin && (
                  <TouchableOpacity onPress={() => setSelectedOrigin(null)}>
                    <Ionicons name="close-circle" size={20} color="rgba(255,255,255,0.3)" />
                  </TouchableOpacity>
                )}
              </TouchableOpacity>

              {/* Divider with swap */}
              <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 4 }}>
                <View style={{ flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginLeft: 46 }} />
                <TouchableOpacity
                  onPress={() => {
                    const tmp = selectedOrigin;
                    setSelectedOrigin(selectedDestination);
                    setSelectedDestination(tmp);
                  }}
                  style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.07)', alignItems: 'center', justifyContent: 'center', marginLeft: 8 }}
                >
                  <Ionicons name="swap-vertical" size={16} color="rgba(255,255,255,0.4)" />
                </TouchableOpacity>
              </View>

              {/* Destination */}
              <TouchableOpacity
                onPress={() => handleFieldFocus('destination')}
                style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10 }}
              >
                <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(168,85,247,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Ionicons name="location" size={14} color="#A855F7" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: '600', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 }}>To</Text>
                  <Text style={{ color: selectedDestination ? 'white' : 'rgba(255,255,255,0.3)', fontSize: 16, fontWeight: '600' }}>
                    {selectedDestination ? selectedDestination.name : 'Where to?'}
                  </Text>
                </View>
                {selectedDestination && (
                  <TouchableOpacity onPress={() => setSelectedDestination(null)}>
                    <Ionicons name="close-circle" size={20} color="rgba(255,255,255,0.3)" />
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            </View>

            {/* ── Genre Chips ── */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
              {genres.map((genre) => (
                <TouchableOpacity
                  key={genre}
                  onPress={() => setSelectedGenre(genre)}
                  style={{
                    marginRight: 8,
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    backgroundColor: selectedGenre === genre ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)',
                    borderWidth: 1,
                    borderColor: selectedGenre === genre ? 'rgba(99,102,241,0.6)' : 'rgba(255,255,255,0.1)',
                  }}
                >
                  <Text style={{ color: selectedGenre === genre ? '#A5B4FC' : 'rgba(255,255,255,0.4)', fontWeight: '600', fontSize: 13 }}>{genre}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* ── Generate Button ── */}
            <AnimatePresence>
              {!isGenerating ? (
                <GradientButton
                  title="Generate Story"
                  onPress={handleGenerateStory}
                  icon="sparkles"
                />
              ) : (
                <MotiView
                  key="loading"
                  from={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  style={{ backgroundColor: 'rgba(99,102,241,0.15)', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(99,102,241,0.3)' }}
                >
                  <MotiView
                    from={{ rotate: '0deg' }}
                    animate={{ rotate: '360deg' }}
                    transition={{ type: 'timing', duration: 1000, loop: true }}
                  >
                    <Ionicons name="sync" size={20} color="#A5B4FC" />
                  </MotiView>
                  <Text style={{ color: '#A5B4FC', fontSize: 16, fontWeight: '700', marginLeft: 10 }}>Weaving your story...</Text>
                </MotiView>
              )}
            </AnimatePresence>
          </BlurView>
        </View>
      </View>

      {/* ── Search Input + Results Dropdown ── */}
      <AnimatePresence>
        {isSearchFocused && (
          <MotiView
            key="search-panel"
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            exit={{ opacity: 0, translateY: -10 }}
            style={{
              position: 'absolute',
              top: insets.top + 80,
              left: 20,
              right: 20,
              zIndex: 100,
            }}
          >
            {/* Search Input */}
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(15,15,35,0.95)', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 12, borderWidth: 1, borderColor: 'rgba(99,102,241,0.5)', marginBottom: 8 }}>
              <Ionicons name="search" size={20} color="#6366F1" />
              <TextInput
                autoFocus
                value={searchQuery}
                onChangeText={handleSearch}
                placeholder={`Search ${activeField === 'origin' ? 'origin' : 'destination'} in Philippines...`}
                placeholderTextColor="rgba(255,255,255,0.3)"
                style={{ flex: 1, color: 'white', fontSize: 16, marginLeft: 12 }}
                returnKeyType="search"
              />
              <TouchableOpacity
                onPress={() => {
                  setIsSearchFocused(false);
                  setSearchQuery('');
                  setSearchResults([]);
                  setActiveField(null);
                  Keyboard.dismiss();
                }}
              >
                <View style={{ backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="close" size={16} color="rgba(255,255,255,0.6)" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Results */}
            {searchResults.length > 0 && (
              <View style={{ backgroundColor: 'rgba(10,10,30,0.97)', borderRadius: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                {searchResults.slice(0, 6).map((place, idx) => (
                  <TouchableOpacity
                    key={place.id}
                    onPress={() => handleSelectPlace(place)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: 16,
                      paddingVertical: 14,
                      borderBottomWidth: idx < Math.min(searchResults.length, 6) - 1 ? 1 : 0,
                      borderBottomColor: 'rgba(255,255,255,0.06)',
                    }}
                  >
                    <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(99,102,241,0.15)', alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
                      <Ionicons name="location-outline" size={18} color="#6366F1" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: 'white', fontSize: 15, fontWeight: '700' }}>{place.name}</Text>
                      <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 1 }}>{place.subtitle}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.2)" />
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* No results */}
            {searchQuery.length >= 2 && searchResults.length === 0 && (
              <View style={{ backgroundColor: 'rgba(10,10,30,0.97)', borderRadius: 18, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }}>
                <Ionicons name="search-outline" size={28} color="rgba(255,255,255,0.2)" />
                <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginTop: 8 }}>No results for "{searchQuery}"</Text>
              </View>
            )}

            {/* Quick picks when no query */}
            {searchQuery.length < 2 && (
              <View style={{ backgroundColor: 'rgba(10,10,30,0.97)', borderRadius: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 }}>
                  <Text style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase' }}>Popular in Philippines</Text>
                </View>
                {PH_PLACES.slice(0, 5).map((place, idx) => (
                  <TouchableOpacity
                    key={place.id}
                    onPress={() => handleSelectPlace(place)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      borderTopWidth: 1,
                      borderTopColor: 'rgba(255,255,255,0.05)',
                    }}
                  >
                    <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: 'rgba(168,85,247,0.15)', alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
                      <Ionicons name="star" size={14} color="#A855F7" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: 'white', fontSize: 14, fontWeight: '600' }}>{place.name}</Text>
                      <Text style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12 }}>{place.subtitle}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </MotiView>
        )}
      </AnimatePresence>

      {/* ── Floating Nav ── */}
      <FloatingNav activeIndex={navIndex} onTabChange={setNavIndex} />
    </View>
  );
}

const mapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#1a1a2e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#16213e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#6b7280' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#c4b5fd' }] },
  { featureType: 'administrative.country', elementType: 'labels.text.fill', stylers: [{ color: '#818cf8' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2d2d4a' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#16213e' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#3b3b5c' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#a78bfa' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#475569' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#1e1e36' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#162032' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
];
