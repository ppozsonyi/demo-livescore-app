export type GetResponse<T, K = {}> = {
    data: T | null;
    isError: boolean;
    error?: string;
    isLoading: boolean;
    isLoadingDebounced: boolean;
    isUnfetched: boolean;
    fetch: (params?: K) => Promise<void>;
}

type CompetitionType = 'LEAGUE' | 'CUP';
type WinnerType = 'HOME' | 'AWAY' | 'DRAW';
type DurationType = 'REGULAR' | 'EXTRA_TIME' | 'PENALTY_SHOOTOUT';

export type StageType = 'FINAL' | 'SEMI_FINALS' | 'QUARTER_FINALS' | 'LAST_16' | 'PLAYOFFS';

export type Competition = {
    id: number;
    name: string;
    area: {
        id: number;
        name: string;
        code: string;
        flag: string;
    };
    type: CompetitionType;
    code: string;
    emblem: string;
}

export type CompetitionListResponse = {
    competitions: Competition[];
}

export type CompetitionResponse = Competition & {
    seasons: {
        id: number;
        startDate: string;
        endDate: string;
        currentMatchday: number;
    }[];
}

export type Match = {
    id: number;
    homeTeam: {
        id: number;
        name: string;
        shortName: string;
        tla: string;
        crest: string;
    };
    awayTeam: {
        id: number;
        name: string;
        shortName: string;
        tla: string;
        crest: string;
    };
    score: {
        fullTime: {
            home: number;
            away: number;
        };
        halfTime: {
            home: number;
            away: number;
        };
        regularTime?: {
            home: number;
            away: number;
        };
        penalties?: {
            home: number;
            away: number;
        };
        winner: WinnerType;
        duration: DurationType;
    };
}

export type MatchesResponse = {
    matches: Match[];
}

export type TableItem = {
    position: number;
    team: {
        id: number;
        shortName: string;
        crest: string;
    };
    playedGames: number;
    points: number;
    won: number;
    draw: number;
    lost: number;
    goalDifference: number;
}

export type StandingsResponse = {
    standings: {
        table: TableItem[];
    }[];
}

export type Scorer = {
    player: {
        id: number;
        name: string;
    };
    team: {
        crest: string;
    };
    goals: number;
    assists: number;
    penalties: number;
}

export type ScorersResponse = {
    scorers: Scorer[];
}
