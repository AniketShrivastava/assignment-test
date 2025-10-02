import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { Card, CardContent, IconButton, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import { removeCard } from '../store/cardsSlice';

const CardItem = ({ card, viewType,onRemove  }) => {

  const dispatch = useDispatch();
  return (
    <Card className={`relative ${viewType === 'grid' ? 'w-64' : 'w-full'}shadow-md`}>
      <IconButton onClick={() => dispatch(removeCard(card.id))}
        className='absolute top-2 right-2 text-red-500'>
        <CloseIcon />
      </IconButton>
      <CardContent>
        <Typography variant='h6'>{card.title}</Typography>
        <Typography variant='body2'>{card.description}</Typography>
      </CardContent>

    </Card>
  )
}

export default CardItem
