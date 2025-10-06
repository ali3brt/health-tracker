import React from 'react';
import { Screen, H1, Card, Text, Muted } from '@/components/Themed';
import { Button, Alert } from 'react-native';
import { useStore } from '@/lib/useStore';

export default function Settings() {
  const { clearAll } = useStore();

  return (
    <Screen>
      <H1>Settings</H1>
      <Card style={{ marginTop: 16, gap: 12 }}>
        <Text>Danger zone</Text>
        <Button title="Clear all data" color="#ff4d4f" onPress={() => {
          Alert.alert('Delete all entries?', 'This cannot be undone.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: async () => { await clearAll(); Alert.alert('Cleared'); } }
          ]);
        }} />
        <Muted>All data is stored locally on your device.</Muted>
      </Card>
    </Screen>
  );
}
