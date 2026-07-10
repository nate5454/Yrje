// Web fallback for react-native-maps: a stylized static map so the app can
// run in a browser (demos, previews). Markers are positioned from their
// coordinates relative to the MapView's initialRegion.
import React, { Children, createContext, isValidElement, ReactNode, useContext } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../theme/theme';

interface Coord {
  latitude: number;
  longitude: number;
}

interface Region extends Coord {
  latitudeDelta: number;
  longitudeDelta: number;
}

const RegionContext = createContext<Region | null>(null);

function toPercent(region: Region, coord: Coord) {
  const x = ((coord.longitude - (region.longitude - region.longitudeDelta / 2)) / region.longitudeDelta) * 100;
  const y = ((region.latitude + region.latitudeDelta / 2 - coord.latitude) / region.latitudeDelta) * 100;
  return {
    left: `${Math.min(Math.max(x, 6), 94)}%`,
    top: `${Math.min(Math.max(y, 8), 92)}%`,
  } as const;
}

export function MapView({
  style,
  initialRegion,
  children,
}: {
  style?: ViewStyle | ViewStyle[];
  initialRegion?: Region;
  children?: ReactNode;
  [key: string]: unknown;
}) {
  const region: Region = initialRegion ?? {
    latitude: 0,
    longitude: 0,
    latitudeDelta: 1,
    longitudeDelta: 1,
  };
  return (
    <View style={[style as ViewStyle, styles.map]}>
      {/* faux street grid */}
      {[18, 42, 66, 88].map((p) => (
        <View key={`h${p}`} style={[styles.road, { top: `${p}%`, left: 0, right: 0, height: 3 }]} />
      ))}
      {[14, 38, 60, 84].map((p) => (
        <View key={`v${p}`} style={[styles.road, { left: `${p}%`, top: 0, bottom: 0, width: 3 }]} />
      ))}
      <View style={[styles.park, { left: '62%', top: '12%' }]} />
      <View style={[styles.water, { left: '4%', top: '64%' }]} />
      <RegionContext.Provider value={region}>{Children.toArray(children)}</RegionContext.Provider>
    </View>
  );
}

export function Marker({ coordinate, children }: { coordinate: Coord; children?: ReactNode; [key: string]: unknown }) {
  const region = useContext(RegionContext);
  if (!region) return null;
  const pos = toPercent(region, coordinate);
  return (
    <View style={[styles.marker, { left: pos.left, top: pos.top }]}>
      {isValidElement(children) || (children && Children.count(children) > 0) ? (
        children
      ) : (
        <View style={styles.defaultPin} />
      )}
    </View>
  );
}

export function Polyline(_props: { [key: string]: unknown }) {
  return null;
}

export default MapView;

const styles = StyleSheet.create({
  map: { backgroundColor: '#DDEBF5', overflow: 'hidden' },
  road: { position: 'absolute', backgroundColor: '#FFFFFF', opacity: 0.9, borderRadius: 2 },
  park: {
    position: 'absolute',
    width: 90,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#CDE8A8',
    opacity: 0.8,
  },
  water: {
    position: 'absolute',
    width: 110,
    height: 70,
    borderRadius: 24,
    backgroundColor: '#AFD3EC',
    opacity: 0.9,
  },
  marker: {
    position: 'absolute',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  defaultPin: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.pink,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
});
