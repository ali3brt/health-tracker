import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text, colors, Card } from './Themed';
import { Ionicons } from '@expo/vector-icons';

export default function StatTile({ label, value, unit, icon, onPress }:{ label:string; value:string|number; unit?:string; icon: keyof typeof Ionicons.glyphMap; onPress?: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={{ flex: 1 }}>
      <Card style={{ alignItems: 'flex-start', gap: 8, marginRight: 12 }}>
        <Ionicons name={icon} size={24} color={colors.accent} />
        <Text style={{ fontSize: 26, fontWeight: '800' }}>{value}{unit ? ` ${unit}` : ''}</Text>
        <Text style={{ color: colors.muted }}>{label}</Text>
      </Card>
    </TouchableOpacity>
  );
}
