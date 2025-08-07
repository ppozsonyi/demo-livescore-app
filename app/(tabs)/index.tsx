import { useGetCompetitionsList } from '@/api/hooks';
import { Competition } from '@/api/types';
import CompetitionList from '@/components/CompetitionList';
import LoadingIndicator from '@/components/LoadingIndicator';
import { useCreators } from '@/redux/hooks';
import { useEffect, useState } from 'react';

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

export default function HomeScreen() {
  const [filteredData, setFilteredData] = useState<Competition[]>([]);

  const { fetch, data, isLoadingDebounced, isUnfetched } = useGetCompetitionsList();
  const { setCompetitions } = useCreators()

  useEffect(() => {
    fetch();
  }, []);

  useEffect(() => {
    if (data) {
      const filtered = data.competitions.filter(competition =>
        LEAGUE_SHORT_LIST.includes(competition.code)
      );
      setFilteredData(filtered);
      setCompetitions(filtered);
    }
  }, [data]);
  
  if (isLoadingDebounced) {
    return <LoadingIndicator />;
  }

  return <CompetitionList data={filteredData} isUnfetched={isUnfetched} />;
}
