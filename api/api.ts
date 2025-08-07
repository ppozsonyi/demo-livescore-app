import ENV from "../.env.js";
import { StageType } from "./types";

const API_URL: string = ENV.API_URL;
const API_KEY: string = ENV.API_KEY;

export const competitions = () => fetch(`${API_URL}/competitions`, {
  headers: {
    'X-Auth-Token': API_KEY,
  },
});

export const competition = ({ id }: { id: string }) => fetch(`${API_URL}/competitions/${id}`, {
  headers: {
    'X-Auth-Token': API_KEY,
  },
});

export const matches = ({ id, season, matchday, stage }: { id: string; season: number; matchday?: number, stage?: StageType }) =>
  fetch(`${API_URL}/competitions/${id}/matches?season=${season}&matchday=${matchday ?? ''}&stage=${stage ?? ''}`, {
    headers: {
      'X-Auth-Token': API_KEY,
    },
  }
);

export const standings = ({ id, season, matchday }: { id: string; season?: number; matchday?: number }) =>
  fetch(`${API_URL}/competitions/${id}/standings?season=${season ?? ''}&matchday=${matchday ?? ''}`, {
    headers: {
      'X-Auth-Token': API_KEY,
    },
  }
);

export const topScorers = ({ id, season }: { id: string; season: number; }) =>
  fetch(`${API_URL}/competitions/${id}/scorers?season=${season}&limit=10`, {
    headers: {
      'X-Auth-Token': API_KEY,
    },
  }
);