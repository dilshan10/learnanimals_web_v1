import React from 'react'
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from './ui/avatar'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from './ui/dropdown-menu'

import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogHeader,
    DialogFooter,
    DialogClose,
} from './ui/dialog'

import { Button } from './ui/button'

export default function Navbar () {
    return (
        <div className='bg-[#81c784] h-[100px] w-full px-[3vw] md:px-[6vw] flex items-center justify-between'>
        
        {/* Left section: Logo + Title */}
            <div className='flex items-center gap-[1vw]'>
                <a href='/dashboard'>
                <img src={"/images/logo.png"} className='w-[70px] h-[70px]' />
                </a>
                <a href='/dashboard'>
                <h1 className='text-black text-[20px] md:text-[30px] lg:text-[40px]'>learnAnimals</h1>
                </a>
            </div>

        {/* Right section: Avatar with Dropdown */}
        <div className='*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2'>
            <DropdownMenu>
                <DropdownMenuTrigger className='w-fit h-fit' asChild>
                    <Avatar className='w-[40px] h-[40px]'>
                        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>

            <DropdownMenuContent className="w-56 mr-[20px] bg-white text-black" align="start">
                <DropdownMenuLabel className='font-bold border-b mb-[10px] mt-[20px]'>My Account</DropdownMenuLabel>
                <DropdownMenuGroup>
                    <DropdownMenuItem>
                        <a href='/profile'>Profile</a>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <a href='/settings'>Settings</a>
                    </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuGroup>
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent className='bg-white text-black'>
                                <DropdownMenuItem>Email</DropdownMenuItem>
                                <DropdownMenuItem>Message</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>More...</DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                    </DropdownMenuSub>
                </DropdownMenuGroup>

                <DropdownMenuItem>
                    <a href='/support'>Support</a>
                </DropdownMenuItem>

                {/* Log out with Dialog */}
                <DropdownMenuItem asChild className=''>
                    <Dialog>
                        <DialogTrigger asChild className='border-t mt-[10px]'>
                            <button className="w-full pt-[5px] pb-[20px] font-bold text-left pl-[5px]">Log out</button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px] bg-white text-black">
                            <DialogHeader>
                                <DialogTitle>Confirm Logout</DialogTitle>
                                <DialogDescription>
                                    Are you sure you want to log out? This action cannot be undone.
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="outline" className='text-white'>Cancel</Button>
                                </DialogClose>
                                <a href='/'><Button variant="destructive" className='text-black w-full'>Log out</Button></a>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </DropdownMenuItem>

            </DropdownMenuContent>
            </DropdownMenu>
        </div>
        </div>
    )
}
