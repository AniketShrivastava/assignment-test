import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import CardItem from './CardItem';
import { Box } from '@mui/material';
import { fetchedCards } from '../store/cardsSlice';

function CardList() {
    const dispatch = useDispatch();
   const {cards, currentPage, pageSize,status,error} = useSelector(state=>state.cards);
//    console.log(JSON.stringify(cards));
   const viewType  = useSelector((state)=>state.ui.viewType);
    useEffect(() => {
        dispatch(fetchedCards());

    }, [dispatch]);
   const handleRemove = (id)=>{
     dispatch(removeCard(id));
   }
     
   const start = (currentPage - 1) * pageSize
   const pagedItems = cards.slice(start, start + pageSize);

   if(status === 'loading') return <h1 className='text-center mt-10'>Loading....</h1>
   if(status === 'failed') return <h1 className='text-center mt-10'>Error:{error}</h1>
   if(pagedItems.length === 0) return <h1 className='text-center mt-10'>No Cards Available</h1>
  return (
    <Box>
    {
        viewType === 'grid' ? (
            <Box className='flex flex-wrap gap-4'>
                {
                    pagedItems.map(card => (
                        <CardItem key={card.id} card={card} viewType={viewType} onRemove={handleRemove} />
                    ))
                }
            </Box>
        ) : (
            <Box className='flex flex-col gap-4'>
                {
                    pagedItems.map(card => (
                        <CardItem key={card.id} card={card} viewType={viewType} onRemove={handleRemove} />
                    ))
                }
            </Box>
        )
    }
    </Box>
  )
}

export default CardList