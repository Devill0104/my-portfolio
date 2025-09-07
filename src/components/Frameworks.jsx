// // Frameworks.jsx
// import OrbitingCircles from "./OrbitingCircles";
// import React, { useMemo } from "react";

// function Frameworks() {
//   const skills = useMemo(
//     () => [
//       "cplusplus",
//       "css3",
//       "git",
//       "html5",
//       "javascript",
//       "react",
//       "node",
//       "tailwindcss",
//       "vitejs",
//     ],
//     []
//   );

//   return (
//     <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
//       {/* Outer orbit */}
//       <OrbitingCircles iconSize={40}>
//         {skills.map((skill) => (
//           <Icon key={skill} src={`assets/logos/${skill}.svg`} />
//         ))}
//       </OrbitingCircles>

//       {/* Inner orbit */}
//       <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
//         {[...skills].reverse().map((skill) => (
//           <Icon key={skill + "-reverse"} src={`assets/logos/${skill}.svg`} />
//         ))}
//       </OrbitingCircles>
//     </div>
//   );
// }

// const Icon = React.memo(({ src }) => (
//   <img
//     src={src}
//     loading="lazy"
//     alt=""
//     className="rounded-sm duration-200 hover:scale-110"
//   />
// ));

// export default Frameworks ;
import React, { useMemo, lazy, Suspense } from "react";

// Lazy load OrbitingCircles
const OrbitingCircles = lazy(() => import("./OrbitingCircles"));

function Frameworks() {
  const skills = useMemo(
    () => [
      "cplusplus",
      "css3",
      "git",
      "html5",
      "javascript",
      "react",
      "node",
      "tailwindcss",
      "vitejs",
    ],
    []
  );

  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      <Suspense fallback={<div>Loading Orbit...</div>}>
        <OrbitingCircles iconSize={40}>
          {skills.map((skill) => (
            <Icon key={skill} src={`assets/logos/${skill}.svg`} />
          ))}
        </OrbitingCircles>

        <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
          {[...skills].reverse().map((skill) => (
            <Icon key={skill + "-reverse"} src={`assets/logos/${skill}.svg`} />
          ))}
        </OrbitingCircles>
      </Suspense>
    </div>
  );
}

const Icon = React.memo(({ src }) => (
  <img
    src={src}
    loading="lazy"
    alt=""
    className="rounded-sm duration-200 hover:scale-110"
  />
));

export default Frameworks;
