
import myBanner from "../assets/banner.jpg"



const Banner1 = () => {
  return (
    <div>
        <div>
        <img src={myBanner} className='w-[1400px] h-[650px] relative mx-3 bg-cover' alt="" />
        <h1 className='text-white left-[47%] text-3xl font-bold opacity-80 absolute top-[53%]'>Welcome To</h1>
        <h1 className=' left-[45%] text-[#373737] font-bold text-4xl absolute top-[60%]'>Fitness</h1>
        <h1 className='text-[#FF9500] left-[53.3%] font-bold text-4xl absolute top-[60%]'>World</h1>
        </div>
    </div>
  )
}

export default Banner1
