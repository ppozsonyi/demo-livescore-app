import CompetitionList from '@/components/CompetitionList';
import { useCompetitionsSelector, useFavoritesSelector } from '@/redux/hooks';

export default function HomeScreen() {
  const competitions = useCompetitionsSelector();
  const favorites = useFavoritesSelector();

  const filteredData = competitions.filter(competition =>
    favorites.includes(competition.id)
  );

  return <CompetitionList data={filteredData} />;
}
