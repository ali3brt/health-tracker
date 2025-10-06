import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { AnyEntry } from '@/lib/types';
import { Card, Text, colors, Muted } from './Themed';
import { Ionicons } from '@expo/vector-icons';

function titleFor(e: AnyEntry) {
  switch (e.kind) {
    case 'water': return `${e.ml} ml water`;
    case 'steps': return `${e.steps} steps`;
    case 'weight': return `${e.kg} kg`;
    case 'sleep': return `${e.hours} h sleep`;
    case 'mood': return `Mood ${e.score}/5`;
  }
}

function iconFor(e: AnyEntry): keyof typeof Ionicons.glyphMap {
  switch (e.kind) {
    case 'water': return 'water-outline';
    case 'steps': return 'walk-outline';
    case 'weight': return 'fitness-outline';
    case 'sleep': return 'moon-outline';
    case 'mood': return 'happy-outline';
  }
}

export default function EntryCard({ entry, onDelete }:{ entry: AnyEntry; onDelete: (id: string) => void }) {
  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
        <Ionicons name={iconFor(entry)} size={22} color={colors.accent} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '700' }}>{titleFor(entry)}</Text>
          <Muted>{new Date(entry.date).toLocaleString()}</Muted>
          {entry.notes ? <Muted style={{ marginTop: 4 }}>{entry.notes}</Muted> : null}
        </View>
      </View>
      <TouchableOpacity onPress={() => onDelete(entry.id)}>
        <Ionicons name="trash-outline" size={22} color={colors.danger} />
      </TouchableOpacity>
    </Card>
  );
}
