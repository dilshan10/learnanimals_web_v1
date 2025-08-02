export default function Home() {
    return (
        <div className="h-dvh w-dvw bg-[#81c784] flex justify-center items-center">
            <div className="w-fit h-fit flex flex-col items-center text-center">
                <img src={"/images/logo.png"} className="h-[160px] w-[160px] bg-transparent" />
                <h1 className="text-[40px] text-black">learnAnimals</h1>
                <p className="text-[14px] text-black">Welcome to learnAnimals</p>
                <div className="flex flex-col md:flex-row gap-[15px] pt-[100px]">
                    <a href="/login"><button className="text-black text-[18px] px-[50px] py-[10px] rounded-[12px] bg-[#ffa726]">Login</button></a>
                    <a href="/signup"><button className="text-black text-[18px] px-[50px] py-[10px] rounded-[12px] bg-[#ffa726]">Sign Up</button></a>
                </div>
            </div>
        </div>
    );
}