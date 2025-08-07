import { TableItem } from '@/api/types';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

type Props = {
  table: TableItem[];
};

const Standings = ({ table }: Props) => {
  return (
    <Animated.View entering={FadeIn.delay(300)}>
      <Text style={styles.title}>
        Standings
      </Text>
      <View style={styles.container}>
        {/* Header Row */}
        <View style={[styles.layoutRow, styles.headerRow]}>
          <View style={styles.row}>
            <Text style={[styles.cell, styles.headerCell]}>Nr.</Text>
            <Text style={[styles.teamCell, styles.headerCell]}>Team</Text>
          </View>
          <View style={styles.row}>
            <Text style={[styles.cell, styles.headerCell]}>P</Text>
            <Text style={[styles.cell, styles.headerCell]}>W</Text>
            <Text style={[styles.cell, styles.headerCell]}>D</Text>
            <Text style={[styles.cell, styles.headerCell]}>L</Text>
            <Text style={[styles.cell, styles.headerCell]}>GD</Text>
            <Text style={[styles.cell, styles.headerCell]}>Pts</Text>
          </View>
        </View>

        {/* Data Rows */}
        {table.map((team) => (
            <View key={team.position} style={styles.layoutRow}>
              <View style={styles.row}>
                <Text style={styles.cell}>{team.position}</Text>
                <View style={styles.teamWrapper}>
                  <Image
                    source={{ uri: team.team.crest }}
                    style={styles.teamBadge}
                    resizeMode="contain"
                  />
                  <Text style={styles.teamCell}>{team.team.shortName}</Text>
                </View>
              </View>
              <View style={styles.row}>
                <Text style={styles.cell}>{team.playedGames}</Text>
                <Text style={styles.cell}>{team.won}</Text>
                <Text style={styles.cell}>{team.draw}</Text>
                <Text style={styles.cell}>{team.lost}</Text>
                <Text style={styles.cell}>{team.goalDifference}</Text>
                <Text style={styles.cell}>{team.points}</Text>
              </View>
            </View>
        ))}
      </View>
    </Animated.View>
  );
}

export default Standings;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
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
  headerRow: {
    backgroundColor: '#a2fa37',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  cell: {
    color: '#fff',
    width: 28,
    textAlign: 'center',
  },
  headerCell: {
    fontWeight: 'bold',
    color: '#000',
  },
  teamCell: {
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
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'left',
    marginVertical: 16,
    marginHorizontal: 16,
  },
});