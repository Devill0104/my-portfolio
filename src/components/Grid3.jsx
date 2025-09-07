// import React from 'react'
// import '../index.css'
// import { useRef } from 'react';
// import { lazy } from 'react'
// const Globe = lazy(() => import('./Globe.jsx'));
// const Grid3 = () => {
//     const ref = useRef();
//     return (
//         <div className='grid-black-color grid-3'>
//             <div className='z-10 w-[50%]'>
//                 <p className='headtext'> Time Zone</p>
//                 <p className='subtext'> Based in India,<br /> open to remote work worldwide</p>
//             </div>
//             <figure ref={ref} className='absolute left-[30%] top-[10%]'>

//                 {<Globe />}
//             </figure>

//         </div>
//     )
// }

// export default Grid3
// import React, { lazy, Suspense, useRef } from 'react';
// import '../index.css';

// const Globe = lazy(() => import('./Globe.jsx'));

// const Grid3 = () => {
//   const ref = useRef();

//   return (
//     <div className="grid-black-color grid-3">
//       <div className="z-10 w-[50%]">
//         <p className="headtext">Time Zone</p>
//         <p className="subtext">
//           Based in India,<br /> open to remote work worldwide
//         </p>
//       </div>

//       <figure ref={ref} className="absolute left-[30%] top-[10%]">
//         <Suspense fallback={<div>Loading Globe...</div>}>
//           <Globe />
//         </Suspense>
//       </figure>
//     </div>
//   );
// };

// export default Grid3;
import React, { lazy, Suspense, useEffect, useState, useRef } from 'react';
import '../index.css';

const Globe = lazy(() => import('./Globe.jsx'));

const Grid3 = () => {
  const ref = useRef();
  const [showGlobe, setShowGlobe] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > window.innerHeight * 0.8) {
        setShowGlobe(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="grid-black-color grid-3">
      <div className="z-10 w-[50%]">
        <p className="headtext">Time Zone</p>
        <p className="subtext">
          Based in India,<br /> open to remote work worldwide
        </p>
      </div>

      {/* <figure ref={ref} className="absolute left-[30%] top-[10%]">
        {showGlobe && (
          <Suspense fallback={<div>Loading Globe...</div>}>
            <Globe />
          </Suspense>
        )}
      </figure> */}
    </div>
  );
};

export default Grid3;
