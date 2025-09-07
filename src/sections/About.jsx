
// import '../index.css'
// import { useRef, useState, useEffect } from 'react'
// import { lazy } from 'react'
// const Grid1 = lazy(() => import('../components/Grid1.jsx'));
// const Grid2 = lazy(() => import('../components/Grid2.jsx'));
// const Grid3 = lazy(() => import('../components/Grid3.jsx'));
// const Grid4 = lazy(() => import('../components/Grid4.jsx'));
// const Grid5 = lazy(() => import('../components/Grid5.jsx'));
// const About = () => {




//   return (
    
//     <section className='c-space section-spacing' id='about'>
//       <h2 className='text-heading'> About Me</h2>
//       <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
   
//         <Grid1/>

//         <Grid2/>

//         <Grid3/>

//         <Grid4/>

//         <Grid5/>
      

//       </div>

//     </section>
//   )
// }

// export default About


import '../index.css';
import { lazy, Suspense } from 'react';

const Grid1 = lazy(() => import('../components/Grid1.jsx'));
const Grid2 = lazy(() => import('../components/Grid2.jsx'));
const Grid3 = lazy(() => import('../components/Grid3.jsx'));
const Grid4 = lazy(() => import('../components/Grid4.jsx'));
const Grid5 = lazy(() => import('../components/Grid5.jsx'));

const About = () => {
  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">

        <Suspense fallback={<div className="min-h-[18rem]">Loading Intro...</div>}>
          <Grid1 />
        </Suspense>

        <Suspense fallback={<div className="min-h-[18rem]">Loading Code Cards...</div>}>
          <Grid2 />
        </Suspense>

        <Suspense fallback={<div className="min-h-[18rem]">Loading Timezone...</div>}>
          <Grid3 />
        </Suspense>

        <Suspense fallback={<div className="min-h-[18rem]">Loading Contact...</div>}>
          <Grid4 />
        </Suspense>

        <Suspense fallback={<div className="min-h-[18rem]">Loading Stack Icons...</div>}>
          <Grid5 />
        </Suspense>

      </div>
    </section>
  );
};

export default About;
