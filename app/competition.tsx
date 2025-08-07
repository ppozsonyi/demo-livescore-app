import { Link, useLocalSearchParams } from 'expo-router';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useGetCompetition, useGetMatches, useGetStandings } from '@/api/hooks';
import { Match, StageType } from '@/api/types';
import ListEmptyView from '@/components/ListEmptyView';
import LoadingIndicator from '@/components/LoadingIndicator';
import MatchdayPicker from '@/components/MatchdayPicker';
import MatchItem from '@/components/MatchItem';
import Standings from '@/components/Standings';
import { useCallback, useEffect, useMemo, useState } from 'react';

const STAGE_NAMES: Record<StageType, string> = {
  PLAYOFFS: 'Play Offs',
  LAST_16: 'Last 16',
  QUARTER_FINALS: 'Quarter Finals',
  SEMI_FINALS: 'Semi Finals',
  FINAL: 'Final',
};

const ItemSeparatorComponent = () => <View style={{ height: 16 }} />;

const renderItem = ({ item }: { item: Match }) => <MatchItem {...item} />;
const keyExtractor = (item: Match) => item.id.toString();

export default function CompetitionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [season, setSeason] = useState<number | null>(null);
  const [selectedMatchday, setSelectedMatchday] = useState<string | StageType | null>(null);
  const [matchdayOptions, setMatchdayOptions] = useState<Record<string, string> | null>(null);

  const { fetch: fetchCompetition, data: competitionData, isLoadingDebounced: isLoadingCompetition } = useGetCompetition();
  const { fetch: fetchMatches, data: matchesData, isLoadingDebounced: isLoadingMatches, isUnfetched } = useGetMatches();
  const { fetch: fetchStandings, data: standingsData, isLoadingDebounced: isLoadingStandings } = useGetStandings();

  const isStage = useMemo(() => Object.keys(STAGE_NAMES).includes(selectedMatchday as string), [selectedMatchday]);

  useEffect(() => {
    fetchCompetition({ id });
  }, [id]);

  useEffect(() => {
    if (competitionData) {
      const lastSeason = competitionData.seasons.find(season => new Date(season.endDate) < new Date());

      if (lastSeason) {
        setSeason(new Date(lastSeason.startDate).getFullYear());
        setSelectedMatchday(lastSeason.currentMatchday.toString());
        const options: Record<string, string> = {};
        Array.from({ length: lastSeason.currentMatchday }, (_, i) => i + 1).forEach(matchday => {
          options[matchday.toString()] = `Matchday ${matchday}`;
        });
        if (competitionData.type === 'CUP') {
          Object.entries(STAGE_NAMES).forEach(([stage, name]) => {
            options[stage] = name;
          });
        }
        setMatchdayOptions(options);
      }
    }
  }, [competitionData]);

  useEffect(() => {
    if (season && selectedMatchday) {
      fetchMatches({
        id,
        season,
        matchday: isStage ? undefined : +selectedMatchday,
        stage: isStage ? selectedMatchday as StageType : undefined
      });

      const isCup = competitionData?.type === 'CUP';
      fetchStandings({
        id,
        season: isCup ? undefined : season,
        matchday: isCup ? undefined : +selectedMatchday,
      });
    }
  }, [id, season, selectedMatchday, isStage, competitionData, fetchMatches, fetchStandings]);

  const StandingsTable = useCallback(() => {
    if (isStage || !standingsData?.standings[0]) return null;

    return <Standings table={standingsData.standings[0].table} />;
  }, [standingsData, isStage]);

  return (
    <SafeAreaView style={styles.container}>
      {matchdayOptions && selectedMatchday && season && (
        <View style={styles.row}>
          <MatchdayPicker
            value={selectedMatchday}
            options={matchdayOptions}
            onValueChange={setSelectedMatchday}
            style={styles.picker}
          />
          <TouchableOpacity>
            <Link href={{ pathname: '/top_scorers_modal', params: { id, season } }}>
              <Text style={styles.text}>Top Scorers</Text>
            </Link>
          </TouchableOpacity>
        </View>
      )}
      {(isLoadingCompetition || isLoadingMatches || isLoadingStandings) ? <LoadingIndicator /> : (
        <FlatList
          data={matchesData?.matches || []}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.contentContainer}
          ItemSeparatorComponent={ItemSeparatorComponent}
          ListFooterComponent={StandingsTable}
          ListEmptyComponent={isUnfetched ? null : ListEmptyView}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 32,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 32,
    marginVertical: 16,
    gap: 24
  },
  text: {
    fontSize: 18,
    color: '#a2fa37'
  },
  picker: {
    flex: 1
  }
});
