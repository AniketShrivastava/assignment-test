import { use, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import Header from './components/Header'
import CardList from './components/CardList'
import { fetchedCards } from './store/cardsSlice'
import PaginationComp from './components/PaginationComp'
import FeedbackForm from './components/FeedBackForm'

function App() {
  const {loading}= useSelector((state)=>state.ui);
  const dispatch = useDispatch();

useEffect(()=>{
  // dispatch(fetchedCards());
  setTimeout(() => {
    dispatch({type:'ui/setLoading',payload:false})
  }, 2000);
}
,[])
if(loading) return <h1 className='text-center mt-10'>Loading....</h1>

  return (
    <div className="flex">
      <Header />
      <div className='p-4 flex-1'>
      <CardList/>
      <PaginationComp/>
      <FeedbackForm/>
      </div>
    </div>
  );
}

export default App
