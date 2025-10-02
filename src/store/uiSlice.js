import { createSlice } from "@reduxjs/toolkit";


const uiSlice = createSlice({
    name:'ui',
    initialState:{
        loading:true,
        viewType:'grid',
        feedbackOpen: false

    },
    reducers:{
        setLoading:(state,action)=>{
            state.loading = action.payload;
        },
        toggleView:(state,action)=>{
            state.viewType = action.payload;
        },
        setFeedbackOpen:(state,action)=>{
            state.feedbackOpen = action.payload;
        }
    }
});

export const {setLoading,toggleView,setFeedbackOpen} = uiSlice.actions;
export default uiSlice.reducer;