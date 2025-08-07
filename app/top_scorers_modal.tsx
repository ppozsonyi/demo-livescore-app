import { useGetTopScorers } from '@/api/hooks';
import LoadingIndicator from '@/components/LoadingIndicator';
import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';


const TopScorersModal = () => {
  const { id, season } = useLocalSearchParams<{ id: string; season: string }>();

  const { data, fetch, isLoadingDebounced } = useGetTopScorers()

  useEffect(() => {
    fetch({ id, season: +season })
  }, [])

  if (isLoadingDebounced) {
    return <LoadingIndicator />;
  }

  if (!data) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.layoutRow}>
        <View style={styles.row}>
          <Text style={[styles.cell, styles.headerCell]}>Nr.</Text>
          <Text style={[styles.teamCell, styles.headerCell]}>Player</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.cell, styles.headerCell]}>G</Text>
          <Text style={[styles.cell, styles.headerCell]}>A</Text>
          <Text style={[styles.cell, styles.headerCell]}>P</Text>
        </View>
      </View>

      {/* Data Rows */}
      {data?.scorers.map((scorer, index) => (
          <View key={index} style={styles.layoutRow}>
            <View style={styles.row}>
              <Text style={styles.cell}>{index + 1}</Text>
              <View style={styles.teamWrapper}>
                <Image
                  source={{ uri: scorer.team.crest }}
                  style={styles.teamBadge}
                  resizeMode="contain"
                />
                <Text style={styles.teamCell}>{scorer.player.name}</Text>
              </View>
            </View>
            <View style={styles.row}>
              <Text style={styles.cell}>{scorer.goals || 0}</Text>
              <Text style={styles.cell}>{scorer.assists || 0}</Text>
              <Text style={styles.cell}>{scorer.penalties || 0}</Text>
            </View>
          </View>
      ))}
    </View>
  );
}

export default TopScorersModal;

const styles = StyleSheet.create({
  container: {
    margin: 16,
  },
  layoutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: '#a2fa37',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  cell: {
    fontSize: 20,
    color: '#fff',
    width: 28,
    textAlign: 'center',
  },
  headerCell: {
    fontWeight: 'bold',
    color: '#fff',
  },
  teamCell: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'left',
  },
  teamWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  teamBadge: {
    width: 18,
    height: 18,
  },
});