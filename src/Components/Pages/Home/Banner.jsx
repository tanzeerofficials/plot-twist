import React from 'react'
import bannerImage from "../../../assets/banner-img.png";
const Banner = () => {
  return (
    <div className='md:p-[4rem] px-[1rem] text-center md:text-start flex flex-col md:flex-row items-center justify-between bg-[#F5F5F5] rounded-lg gap-8'> 
        <div>
            <h1  className='md:text-4xl text-2xl mt-4 md:mt-0 font-serif'>Explore Books That Make You Rethink...</h1>
            <button onClick={()=>window.location.href='#booklist'} className='btn md:btn-lg btn-sm  btn-green text-white mt-2 md:mt-4'>View The List</button>
        </div>
        <div>
            <img src={bannerImage} alt="Banner" />
        </div>
    </div>
  )
}

export default Banner;