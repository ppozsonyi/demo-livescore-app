import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";
import { competition, competitions, matches, standings, topScorers } from "./api";
import type { CompetitionListResponse, CompetitionResponse, GetResponse, MatchesResponse, ScorersResponse, StageType, StandingsResponse } from "./types";

const DEBOUNCE_TIMEOUT = 300;

const useGet = <T, K = {}>(request: (params: K) => Promise<Response>): GetResponse<T, K> => {
    const [isLoading , setIsLoading] = useState(false);
    const [isLoadingDebounced , setIsLoadingDebounced] = useState(false);
    const [canHide, setCanHide] = useState(true);
    const [isUnfetched, setIsUnfetched] = useState(true);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const [data, setData] = useState<T | null>(null);

    const fetch = useCallback(async (params: K = {} as K) => {
        try {
            setIsLoading(true);
            const response = await request(params);
            if (!response.ok) {
                const errorData = await response.json();
                setIsError(true);
                setError(errorData.message || "An error occurred");
            } else {
                const data = await response.json();
                setData(data);
            }
        } catch (error) {
            setIsError(true);
            setError("An error occurred");
        } finally {
            setIsLoading(false);
            setIsUnfetched(false);
        }
    }, [request]);

    useEffect(() => {
      let showTimer: number, hideTimer: number;
      if (isLoading) {
        showTimer = setTimeout(() => {
          setIsLoadingDebounced(true);
          setCanHide(false);
          hideTimer = setTimeout(() => {
            setCanHide(true);
          }, DEBOUNCE_TIMEOUT);
        }, DEBOUNCE_TIMEOUT);
      } else {
        if (canHide) {
          setIsLoadingDebounced(false);
        }
      }
      return () => {
        showTimer && canHide && clearTimeout(showTimer);
        hideTimer && canHide && clearTimeout(hideTimer);
      };
    }, [isLoading, canHide]);

    useEffect(() => {
      if (error) {
          Alert.alert("Error", error)
      }
    }, [error]);

    return {
        fetch,
        data,
        isError,
        error: isError ? error : undefined,
        isLoading,
        isLoadingDebounced,
        isUnfetched,
    };
};

export const useGetCompetitionsList = () => useGet<CompetitionListResponse>(competitions);

export const useGetCompetition = () => useGet<CompetitionResponse, { id: string }>(competition);

export const useGetMatches = () => useGet<MatchesResponse, { id: string; season: number; matchday?: number; stage?: StageType }>(matches);

export const useGetStandings = () => useGet<StandingsResponse, { id: string; season?: number; matchday?: number }>(standings);

export const useGetTopScorers = () => useGet<ScorersResponse, { id: string; season: number; }>(topScorers);

