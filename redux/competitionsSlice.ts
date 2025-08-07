import { Competition } from "@/api/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
    competitions: [] as Competition[]
};

const competitionsSlice = createSlice({
    name: 'competitions',
    initialState,
    reducers: {
        setCompetitions: (state, action: PayloadAction<Competition[]>) => {
            state.competitions = action.payload;
        }
    }
});

export const { setCompetitions } = competitionsSlice.actions;
export default competitionsSlice.reducer;
