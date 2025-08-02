'use client'

import { useState } from "react"
import { Button } from "./ui/button"
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { LayoutGrid, List } from "lucide-react"
import { animals } from "@/data/animals"

export default function GridListMenu () {
    const [isGridView, setIsGridView] = useState(true)

    return (
        <div className="px-[3vw] md:px-[6vw] py-[10px]">
            <div className="h-[50px] rounded-[15px] bg-gray-100 flex justify-end items-center px-4">
                <Button
                    variant="ghost"
                    onClick={() => setIsGridView(!isGridView)}
                    className="p-2 text-black"
                >
                    {isGridView ? <List className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
                </Button>
            </div>
            <div className={`h-[450px] rounded-[15px] bg-gray-100 mt-[10px] p-[10px] overflow-y-auto ${isGridView ? 'grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[10px]' : 'grid grid-cols-1 md:grid-cols-2 gap-[10px]'}`}>
                {animals.map((animal, index) => (
                    <a key={index} href={`details/${animal.id}`}>
                        <Card className={`w-full hover:bg-[#81c784] ${!isGridView ? 'flex flex-row items-center gap-4 p-4' : ''}`}>
                            {isGridView ? (
                                <>
                                   <CardHeader>
                                        <CardTitle className="text-black">{animal.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <img
                                            src={animal.image}
                                            alt={animal.name}
                                            className="w-full h-[200px] object-cover object-center rounded"
                                        />
                                    </CardContent>
                                </>
                            ) : (
                                <>
                                    <CardHeader>
                                        <img
                                            src={animal.image}
                                            alt={animal.name}
                                            className="w-[30px] h-[30px] object-cover object-center rounded"
                                        />
                                    </CardHeader>
                                    <CardContent>
                                        <CardTitle className="text-black">{animal.name}</CardTitle>
                                    </CardContent>
                                </>
                            )}
                        </Card>
                    </a>
                ))}
            </div>
        </div>
    )
}