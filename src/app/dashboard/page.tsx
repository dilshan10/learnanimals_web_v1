import GridListMenu from '@/components/gridListMenu'
import Navbar from '@/components/navbar'
import React from 'react'

const page = () => {
    return (
        <div className='bg-white w-full h-dvh'>
            <Navbar/>
            <GridListMenu/>
        </div>
    )
}

export default page
