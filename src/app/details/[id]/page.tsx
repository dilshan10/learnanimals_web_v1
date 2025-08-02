"use client"

import Navbar from '@/components/navbar';
import { animals } from '@/data/animals';
import { useParams } from 'next/navigation'
import React from 'react'

export default function DetailsPage () {

    const params = useParams()
    const id  = params?.id;

    const animal = animals.find(a => a.id === id);

    return (
        <div className=''>
            <Navbar/>
            <div className="bg-[white] px-[3vw] md:px-[6vw]">
                <h1 className="text-[20px] md:text-[40px] font-bold text-black">{animal?.name}</h1>
                <img src={animal?.image} className='h-[300px] w-[300px] object-center object-cover rounded-[15px]' />
                <p className="text-[14px] md:text-[20px] text-black pt-[20px]" dangerouslySetInnerHTML={{ __html: animal?.details! }} />
            </div>
        </div>
        
    )
}
