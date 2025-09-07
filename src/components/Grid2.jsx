import React from 'react'
import Card from '../components/Card'
import '../index.css'
import { useRef } from 'react';
const Grid2 = () => {

      const grid2Container = useRef();
      const ref = useRef();

  return (
     <div className='grid-default-color grid-2'>
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-5xl text-gray-500">
              CODE IS CRAFT
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="Scalable"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="Robust"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="Creative"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="Beutiful"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="Dynamic"
              containerRef={grid2Container}
            />
          </div>
        </div>
  )
}

export default Grid2