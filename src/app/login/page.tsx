import React from 'react'

const page = () => {
    return (
        <div className="h-dvh w-dvw bg-[#81c784] flex justify-center items-center">
            <div className="w-fit h-fit flex flex-col items-center text-center border border-black rounded-[20px] p-[20px]">
                <img src={"/images/logo.png"} className="h-[160px] w-[160px] bg-transparent" />
                <h1 className="text-[40px] text-black">learnAnimals</h1>
                <p className="text-[14px] text-black">Welcome to learnAnimals</p>
                <div className="flex items-center p-[10px]">
                    <form className='flex flex-col gap-[14px]'>
                        <input type='text' name='username' className='py-[7px] px-[25px] text-[18px] text-black border border-black rounded-[15px] focus:outline-none' placeholder='Email or Username'/>
                        <input type='password' name='password' className='py-[7px] px-[25px] text-[18px] text-black border border-black rounded-[15px] focus:outline-none' placeholder='Password'/>
                        <div className="flex justify-center">
                            <a href="/dashboard"><button type='button' className="text-black text-[18px] px-[50px] py-[10px] rounded-[12px] bg-[#ffa726] border border-black">Login</button></a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default page
