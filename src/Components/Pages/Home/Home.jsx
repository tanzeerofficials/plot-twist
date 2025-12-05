import React from 'react'
import Banner from './Banner'
import Books from './Books'
import { useLoaderData } from 'react-router-dom'

const Home = () => {
    const booksData=useLoaderData();
    
  return (
    <div className='md:p-[5rem]'>
        <Banner></Banner>
        <Books booksData={booksData}></Books>
    </div>
  )
}

export default Home