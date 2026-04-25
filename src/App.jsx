import React, { useState, useRef } from 'react'
import cute_cat from "./assets/cute_cat.png"
import donald_duck from "./assets/donald_duck.gif"

const App = () => {

  const [pos, setpos] = useState({ x: 0, y: 0 });

  const [click, setclick] = useState(true)

  const resetRef = useRef(null);

  const moveButtonBigScreen = (e) => {
    console.log(e);
    
    setpos({
      x: (Math.random() - 0.5) * 300,
      y: (Math.random() - 0.5) * 300
    })
  }

  const moveButtonSmallScreen = (e) => {
    console.log(e);
    
    setpos({
      x: (Math.random() - 0.8) * 300,
      y: (Math.random() - 0.8) * 300
    })
  }

  const buttonReset = () => {
    clearTimeout(resetRef.current);

    resetRef.current = setTimeout(() => {
      setpos({
        x: 0,
        y: 0
      });
    }, 3000);
  };

  const buttonClick = () => {
    setclick(false)
  }


  return (
    <div className='bg-pink-300 text-white w-screen h-screen flex justify-center items-center overflow-hidden'>
      <div className='bg-white rounded-2xl px-15 py-10 text-black text-center p-5 flex justify-around flex-col md:flex-row md:gap-2 items-center h-[40rem] md:h-fit w-[19rem] sm:w-md md:w-4xl '>
        
        <div className='w-[10rem] h-[12rem]  sm:w-[12rem] md:w-[18.5rem] sm:h-full ml-10 md:ml-0 md:mr-20 flex justify-center items-center'>
          <img src={cute_cat} className='w-full h-full'/>
        </div>

        <div className='w-[50%]'>
          { click ? (
            <div className='flex flex-col gap-5 items-center'>
              <h1 className='font-bold font-mono text-md sm:text-2xl my-5'>Will you marry me?</h1>

              <div className='flex justify-around mt-2 items-center relative'>
                <button 
                className='px-3 py-2 sm:px-6 sm:py-4 bg-pink-500 text-white mr-35 rounded-2xl'
                onClick={buttonClick}
                >YES</button>

                <button 
                className='p-3 text-red-600 absolute right-0 transition-all duration-50 ease z-20 select-none' 
                onMouseEnter={moveButtonBigScreen} 
                onClick={moveButtonSmallScreen}
                onMouseLeave={buttonReset}
                onTouchEnd={buttonReset}
                style={{transform:`translate(${pos.x}px, ${pos.y}px)`}}
                >NO</button>
              </div>

              <div className='mt-8 md:mt-12 font-mono'>
                I think <span className='text-red-500'>no</span> is upset
              </div>
            </div>
            ) : (

            <div className='flex justify-center items-center w-50 sm:w-80 md:w-96 relative md:top-5'>
              <img src={donald_duck} className='rounded-2xl w-full h-full sm:mr-30 mr-22 mb-10 mt-15 sm:mt-10 md:mr-0 md:mt-0 ' />
            </div> 
            )
          }
        </div>

      </div>
    </div>
  )
}

export default App