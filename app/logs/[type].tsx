import React, { useMemo, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, H1, Text, Card, Muted, colors } from '@/components/Themed';
import { View, TextInput, Button, ScrollView, Alert } from 'react-native';
import { AnyEntry, EntryKind } from '@/lib/types';
import { useStore } from '@/lib/useStore';
import EntryCard from '@/components/EntryCard';

const labels: Record<EntryKind, { title: string; placeholder: string; key: string; unit?: string }> = {
  water: { title: 'Water', placeholder: 'e.g., 250', key: 'ml', unit: 'ml' },
  steps: { title: 'Steps', placeholder: 'e.g., 3000', key: 'steps' },
  weight: { title: 'Weight', placeholder: 'e.g., 72.5', key: 'kg', unit: 'kg' },
  sleep: { title: 'Sleep', placeholder: 'e.g., 7.5', key: 'hours', unit: 'h' },
  mood: { title: 'Mood (1-5)', placeholder: '1-5', key: 'score' },
};

function clampMood(n: number) { return Math.max(1, Math.min(5, Math.round(n))); }

export default function LogType() {
  const params = useLocalSearchParams<{ type: EntryKind }>();
  const type = (params.type ?? 'water') as EntryKind;
  const { entries, addEntry, deleteEntry } = useStore();
  const [value, setValue] = useState('');
  const [notes, setNotes] = useState('');

  const title = labels[type].title;

  const list = useMemo(() => entries.filter(e => e.kind === type), [entries, type]);

  function submit() {
    const num = Number(value);
    if (!value || Number.isNaN(num)) {
      Alert.alert('Please enter a number');
      return;
    }
    const base = { id: Math.random().toString(36).slice(2), kind: type, date: new Date().toISOString(), notes };
    let entry: AnyEntry;
    switch (type) {
      case 'water': entry = { ...base, kind: 'water', ml: Math.round(num) }; break;
      case 'steps': entry = { ...base, kind: 'steps', steps: Math.round(num) }; break;
      case 'weight': entry = { ...base, kind: 'weight', kg: Number(num.toFixed(1)) }; break;
      case 'sleep': entry = { ...base, kind: 'sleep', hours: Number(num.toFixed(1)) }; break;
      case 'mood': entry = { ...base, kind: 'mood', score: clampMood(num) as any }; break;
    }
    addEntry(entry);
    setValue('');
    setNotes('');
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 16 }}>
        <H1>{title}</H1>
        <Card>
          <Text style={{ marginBottom: 8 }}>Add new</Text>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <TextInput
              value={value}
              onChangeText={setValue}
              inputMode="decimal"
              keyboardType="numeric"
              placeholder={labels[type].placeholder}
              placeholderTextColor={colors.muted}
              style={{ flex: 1, color: 'white', borderWidth: 1, borderColor: '#2a2a31', borderRadius: 12, padding: 12 }}
            />
            <Button title="Save" onPress={submit} />
          </View>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Notes (optional)"
            placeholderTextColor={colors.muted}
            style={{ marginTop: 8, color: 'white', borderWidth: 1, borderColor: '#2a2a31', borderRadius: 12, padding: 12 }}
          />
          <Muted style={{ marginTop: 8 }}>Tip: water in ml, weight in kg, sleep in hours, mood 1-5.</Muted>
        </Card>

        <View>
          {list.length === 0 ? <Muted>No entries yet.</Muted> : list.map(e => (
            <EntryCard key={e.id} entry={e} onDelete={deleteEntry} />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
