// import { lazy } from 'react'
// const Frameworks = lazy(() => import('../components/Frameworks'));
// import '../index.css'

// const Grid5 = () => {
//   return (
//      <div className="grid-default-color grid-5 relative">
//           {/* Left content */}
//           <div className="z-10 w-[50%]">
//             <p className="headText">Tech Stack</p>
//             <p className="subtext">
//               I specialize in building robust and scalable applications. I also have knowledge of 
//               C++ & can implement GSAP and framer motion to 
//               create beautiful animated web applications.
//             </p>
//           </div>

//           {/* Right orbiting frameworks (same styling as your earlier code) */}
//           <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
//             <Frameworks />
//           </div>
//         </div>
//   )
// }

// export default Grid5
import React, { lazy, Suspense } from 'react';
import '../index.css';

const Frameworks = lazy(() => import('../components/Frameworks'));

const Grid5 = () => {
  return (
    <div className="grid-default-color grid-5 relative">
      <div className="z-10 w-[50%]">
        <p className="headText">Tech Stack</p>
        <p className="subtext">
          I specialize in building robust and scalable applications. I also have knowledge of 
          C++ & can implement GSAP and framer motion to 
          create beautiful animated web applications.
        </p>
      </div>

      <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
        <Suspense fallback={<div>Loading Frameworks...</div>}>
          <Frameworks />
        </Suspense>
      </div>
    </div>
  );
};

export default Grid5;
