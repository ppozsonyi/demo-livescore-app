import { Competition } from "@/api/types";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "./store";

export const useCompetitionsSelector = () => {
  return useSelector((state: RootState) => state.competitions.competitions);
}

export const useFavoritesSelector = () => {
  return useSelector((state: RootState) => state.favorites.favorites);
}

export const useCreators = () => {
    const dispatch = useDispatch<AppDispatch>();

    const addFavorite = (competitionId: number) => {
        dispatch({ type: 'favorites/addFavorite', payload: competitionId });
    }

    const removeFavorite = (competitionId: number) => {
        dispatch({ type: 'favorites/removeFavorite', payload: competitionId });
    }

    const setCompetitions = (competitions: Competition[]) => {
        dispatch({ type: 'competitions/setCompetitions', payload: competitions });
    }

    return {
        addFavorite,
        removeFavorite,
        setCompetitions
    };
}