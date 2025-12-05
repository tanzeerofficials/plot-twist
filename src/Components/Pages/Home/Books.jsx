import React from 'react'
import BookCard from './BookCard';



const Books = ({ booksData }) => {
  return (
    <div id='booklist' className='text-center py-4 md:py-[4rem]'>
        <div>
            <h1  className='text-3xl font-serif text-green'>Books Today</h1>
           
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:mt-[2rem] place-items-center  px-4'>
                {
                    booksData.map(book=><BookCard key={book.bookId} book={book}></BookCard>)
                }
            </div>
        </div>
    </div>
  )
}

export default Books