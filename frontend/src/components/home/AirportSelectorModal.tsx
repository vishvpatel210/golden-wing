import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { Airport } from '@/types/flight';
import { MAJOR_AIRPORTS } from '@/constants/airports';

interface AirportSelectorModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (airport: Airport) => void;
  title: string;
  selectedCode?: string;
}

export const AirportSelectorModal: React.FC<AirportSelectorModalProps> = ({
  visible,
  onClose,
  onSelect,
  title,
  selectedCode,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAirports = MAJOR_AIRPORTS.filter((airport) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      airport.city.toLowerCase().includes(q) ||
      airport.code.toLowerCase().includes(q) ||
      airport.country.toLowerCase().includes(q) ||
      airport.name.toLowerCase().includes(q)
    );
  });

  const handleSelect = (airport: Airport) => {
    onSelect(airport);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
              <Ionicons name="close" size={22} color={Colors.text} />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={Colors.primary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search city, airport name, or code (e.g. DXB, London)"
              placeholderTextColor={Colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="words"
              clearButtonMode="while-editing"
            />
          </View>

          {/* Airport List */}
          <FlatList
            data={filteredAirports}
            keyExtractor={(item) => item.code}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = item.code === selectedCode;

              return (
                <TouchableOpacity
                  onPress={() => handleSelect(item)}
                  activeOpacity={0.7}
                  style={[styles.itemCard, isSelected && styles.itemCardSelected]}>
                  <View style={styles.codeBadge}>
                    <Text style={styles.codeText}>{item.code}</Text>
                  </View>

                  <View style={styles.infoCol}>
                    <Text style={styles.cityName}>
                      {item.city}, {item.country}
                    </Text>
                    <Text style={styles.airportName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    {item.terminal && (
                      <Text style={styles.terminalText}>Terminal: {item.terminal}</Text>
                    )}
                  </View>

                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={22} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0E0E0E',
  },
  container: {
    flex: 1,
    backgroundColor: '#0E0E0E',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  title: {
    ...Typography.title,
    color: Colors.text,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    marginHorizontal: Spacing.xl,
    marginVertical: Spacing.base,
    paddingHorizontal: Spacing.base,
    height: 48,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: Colors.text,
    ...Typography.body,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.sm,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.base,
  },
  itemCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  codeBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  codeText: {
    ...Typography.title,
    color: Colors.primary,
    fontWeight: '800',
  },
  infoCol: {
    flex: 1,
    gap: 2,
  },
  cityName: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  airportName: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  terminalText: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
    marginTop: 2,
  },
});
