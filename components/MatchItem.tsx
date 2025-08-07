import { Match } from "@/api/types";
import { Image, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

type Props = Match;

const MatchItem = ({ homeTeam, awayTeam, score }: Props) => {
  return (
    <Animated.View entering={FadeIn.duration(300)} style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.team}>
          <Image
            source={{ uri: homeTeam.crest }}
            style={styles.teamBadge}
            resizeMode="contain"
          />
          <Text style={styles.text}>{homeTeam.shortName}</Text>
        </View>
        <View style={styles.scoreTextContainer}>
          {score.penalties && (
            <Text style={styles.penaltyText}>
              ({score.penalties.home})
            </Text>
          )}
          <Text style={styles.scoreText}>
            {score.regularTime?.home ?? score.fullTime.home}
          </Text>
        </View>
      </View>
      <View style={styles.bottomRow}>
        <View style={styles.team}>
          <Image
            source={{ uri: awayTeam.crest }}
            style={styles.teamBadge}
            resizeMode="contain"
          />
          <Text style={styles.text}>{awayTeam.shortName}</Text>
        </View>
        <View style={styles.scoreTextContainer}>
          {score.penalties && (
            <Text style={styles.penaltyText}>
              ({score.penalties.away})
            </Text>
          )}
          <Text style={styles.scoreText}>
            {score.regularTime?.away ?? score.fullTime.away}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

export default MatchItem;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    gap: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderLeftWidth: 12,
    borderLeftColor: '#a2fa37',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 12,
    backgroundColor: '#4d4a4a',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderLeftWidth: 12,
    borderLeftColor: '#a2fa37',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 12,
    backgroundColor: '#4d4a4a',
  },
  team: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  teamBadge: {
    width: 32,
    height: 32,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scoreTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scoreText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    minWidth: 16,
  },
  penaltyText: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
    minWidth: 16,
  },
});
