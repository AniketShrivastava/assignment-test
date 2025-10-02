import { Box, Button, IconButton } from '@mui/material'
import React from 'react'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { setPage } from '../store/cardsSlice';
import { useDispatch, useSelector } from 'react-redux';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

function PaginationComp() {
    const dispatch = useDispatch();
    const {cards, currentPage, pageSize} = useSelector(state=>state.cards);
    const totalPages = Math.max(1, Math.ceil(cards.length / pageSize));
    const pages = Array.from({length: totalPages}).map((_,i)=>i+1) ;

    const gotoPage = (page)=>{
        dispatch(setPage(page));

    }
  return (

    <Box display={"flex"} justifyContent="center" alignItems="center" mt={3} gap={2} flexWrap="wrap">
    <IconButton>
    <ArrowBackIosNewIcon/>
    </IconButton>
    {
        pages.map(p=>(
            <Button key={p} variant={p===currentPage ? 'contained' : 'outlined'}
            onClick={()=>gotoPage(p)}
            size='small'>
                {p}
            </Button>
        ))
    }
    <IconButton onClick={()=>gotoPage(currentPage + 1)} disabled={currentPage === totalPages}>
    <ArrowForwardIosIcon/>
    </IconButton>
    </Box>
  )
}

export default PaginationComp