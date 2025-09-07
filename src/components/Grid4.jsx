import React from 'react'
import '../index.css'
import CopyEmailButton from '../components/CopyEmailButton'
const Grid4 = () => {
    return (
        <div className='grid-special-color grid-4'>
            <div className="flex flex-col items-center justify-center gap-4 size-full">
                <p className="text-center headtext">
                    Do you want to start a project together?
                </p>
                <CopyEmailButton />
            </div>

        </div>
    )
}

export default Grid4