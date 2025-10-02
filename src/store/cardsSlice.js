import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const PAGE_SIZE = 6;


export const fetchedCards = createAsyncThunk('cards/fetchCards', async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    // console.log('object', response.data);
    return response.data.slice(0, 30).map(card => ({
        userId: card.userId,
        id: card.id,
        title: card.title,
        description: card.body,

    }));

});

const cardsSlice = createSlice({
    name:'cards',
    initialState:{
        cards:[],
        currentPage:1,
        pageSize:PAGE_SIZE,
        status:'idle',
        error:null

    },
    reducers:{
        removeCard:(state,action)=>{
            const id = action.payload;
            state.cards = state.cards.filter(card => card.id !== id);
            const totalppages = Math.max(1, Math.ceil(state.cards.length / state.pageSize));
            if(state.currentPage > totalppages) state.currentPage = totalppages;
            
        },
        setPage:(state,action)=>{
            const page = action.payload;
            const totalPages = Math.max(1, Math.ceil(state.cards.length / state.pageSize));
            state.currentPage = Math.min(Math.max(1, page), totalPages);
        },
        setCards:(state,action)=>{
            state.cards = action.payload;
            const totalPages = Math.max(1, Math.ceil(state.cards.length / state.pageSize));
            if(state.currentPage > totalPages) state.currentPage = totalPages;
        },
       

    },
     extraReducers:(builder)=>{
            builder
            .addCase(fetchedCards.pending,(state)=>{
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchedCards.fulfilled,(state,action)=>{
                // console.log("object", action.payload)
                state.status = 'succeeded';
                state.cards = action.payload;
            })
            .addCase(fetchedCards.rejected,(state,action)=>{
                state.status = 'failed';
                state.error = action.error.message;
            });
        }
});

export const {removeCard,setPage,setCards} = cardsSlice.actions;
export default cardsSlice.reducer;