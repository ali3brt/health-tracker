import React, { useMemo } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { Screen, H1, Text, Muted, colors, Card } from '@/components/Themed';
import { useStore } from '@/lib/useStore';
import StatTile from '@/components/StatTile';
import { useRouter } from 'expo-router';
import { VictoryLine, VictoryChart, VictoryTheme } from 'victory-native';

function sum<T>(arr: T[], pick: (x: T) => number) { return arr.reduce((a,b)=>a+pick(b), 0); }

export default function Dashboard() {
  const router = useRouter();
  const { entries } = useStore();

  const today = new Date();
  const isoDay = today.toISOString().slice(0,10);
  const todays = useMemo(() => entries.filter(e => e.date.slice(0,10) === isoDay), [entries]);
  const last7 = useMemo(() => {
    const now = new Date();
    const past = new Date(now); past.setDate(past.getDate()-6);
    return entries.filter(e => new Date(e.date) >= past);
  }, [entries]);

  const stats = {
    water: sum(todays.filter(e=>e.kind==='water'), e=> (e as any).ml),
    steps: sum(todays.filter(e=>e.kind==='steps'), e=> (e as any).steps),
    sleep: sum(todays.filter(e=>e.kind==='sleep'), e=> (e as any).hours),
    moodAvg: (() => {
      const moods = todays.filter(e=>e.kind==='mood') as any[];
      return moods.length ? (moods.reduce((a,b)=>a+b.score,0)/moods.length).toFixed(1) : '—';
    })(),
    weight: (() => {
      const w = entries.filter(e=>e.kind==='weight').sort((a,b)=>b.date.localeCompare(a.date))[0] as any;
      return w ? w.kg : '—';
    })(),
  };

  const chartData = Array.from({length:7}).map((_,i) => {
    const d = new Date(); d.setDate(d.getDate()-(6-i));
    const key = d.toISOString().slice(0,10);
    const dayWater = entries.filter(e=>e.kind==='water' && e.date.slice(0,10)===key) as any[];
    return { x: d, y: dayWater.reduce((a,b)=>a+b.ml,0) };
  });

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 16 }}>
        <H1>Welcome back 👋</H1>
        <Muted>Today’s snapshot</Muted>

        <View style={{ flexDirection: 'row' }}>
          <StatTile label="Water" value={stats.water} unit="ml" icon="water-outline" onPress={()=>router.push('/logs/water')} />
          <StatTile label="Steps" value={stats.steps} unit="" icon="walk-outline" onPress={()=>router.push('/logs/steps')} />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <StatTile label="Sleep" value={stats.sleep} unit="h" icon="moon-outline" onPress={()=>router.push('/logs/sleep')} />
          <StatTile label="Weight" value={stats.weight} unit="kg" icon="fitness-outline" onPress={()=>router.push('/logs/weight')} />
        </View>

        <Card>
          <Text style={{ fontWeight: '700', marginBottom: 8 }}>Water (last 7 days)</Text>
          <VictoryChart theme={VictoryTheme.material} padding={{ top: 10, left: 40, right: 10, bottom: 30 }}>
            <VictoryLine data={chartData} x="x" y="y" />
          </VictoryChart>
        </Card>

        <TouchableOpacity onPress={()=>router.push('/logs/mood')}>
          <Card>
            <Text style={{ fontWeight: '700' }}>Mood</Text>
            <Muted>Today’s avg: {stats.moodAvg}</Muted>
          </Card>
        </TouchableOpacity>
      </ScrollView>
    </Screen>
  );
}
