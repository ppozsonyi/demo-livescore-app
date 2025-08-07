import { Competition } from '@/api/types';
import CompetitionItem from '@/components/CompetitionItem';
import ListEmptyView from '@/components/ListEmptyView';
import { FlatList, StyleSheet, View } from 'react-native';

const LEAGUE_SHORT_LIST = [
  'ELC',
  'PL',
  'BL1',
  'FL1',
  'SA',
  'PPL',
  'PD',
  'DED',
  'CL',
];

const ItemSeparatorComponent = () => <View style={{ height: 24 }} />;

const renderItem = ({ item }: { item: Competition }) => <CompetitionItem {...item} />
const keyExtractor = (item: Competition) => item.id.toString();

type Props = {
    data: Competition[];
    isUnfetched?: boolean;
}

function CompetitionList({ data, isUnfetched = false }: Props) {
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.contentContainer}
      ItemSeparatorComponent={ItemSeparatorComponent}
      ListEmptyComponent={isUnfetched ? null : ListEmptyView}
    />
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: 16,
  }
});

export default CompetitionList;
