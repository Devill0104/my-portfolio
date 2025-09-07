

import React from 'react'
import '../index.css'
const Grid1 = () => {
    return (
        <div className="flex items-end grid-default-color grid-1">
            <img
                src="assets/coding-pov.png"
                className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
            />
            <div className="z-10">
                <p className="headtext">Hi, I'm Aditya</p>
                <p className="subtext">
                    Over the past 2 years, I have developed my frontend and backend
                    skills to deliver dynamic and scalable and web applications.
                </p>
            </div>
            <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />


        </div>
    )
}

export default Grid1