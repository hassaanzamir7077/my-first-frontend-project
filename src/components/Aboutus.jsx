import React from 'react'
import leftimg from '../assets/left.jpeg'
import rightimg from '../assets/right.webp'

const Aboutus = () => {
  return (
    <div>
      <h1 className='text-2xl text-center  mt-6 font-semibold'>About FitenssWorld</h1>
        <div className='flex justify-between m-10'>
           <div>
            <img src={leftimg} className= 'w-[500px] h-[350px]'   alt="" />
           </div> 

            <div className='w-[50%] flex  items-center'>Welcome to FitnessWorld - your ultimate destination for health, strength, and transformation.We believe that fitness is not just a goal; it's a lifestyle. Whether you're just starting your fitness journey or looking to reach the next level, FitnessWorld is here to guide, support, and motivate you every step of the way.<br></br> Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni quae neque minima iste? Repellendus expedita quas doloremque ex doloribus architecto sint. Reprehenderit asperiores ipsum magnam cumque vitae voluptatem ea, cupiditate minima dicta aliquam nesciunt labore, exercitationem harum nulla accusantium, ipsa deserunt! Quos dicta voluptate praesentium error nemo commodi labore sit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate tempora commodi quisquam minus quo praesentium tempore natus quod delectus velit quis quas perferendis ipsa perspiciatis distinctio suscipit, mollitia soluta facere vitae nihil pariatur cumque temporibus cum maxime. Sit ab, blanditiis, unde omnis cupiditate ipsam libero iusto culpa veniam iste reiciendis.</div>
        </div>


         <div className='flex justify-between m-14'>

          <div className='w-[40%] flex  items-center'>Our platform is built to inspire people of all ages to take control of their health through workout routines, nutrition tips, expert advice, and a strong community. We aim to make fitness simple, fun, and accessible for everyone.
          Join us and become a part of a growing community dedicated to living healthier, stronger, and better every day.<br></br> Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni quae neque minima iste? Repellendus expedita quas doloremque ex doloribus architecto sint. Reprehenderit asperiores ipsum magnam cumque vitae voluptatem ea, cupiditate minima dicta aliquam nesciunt labore, exercitationem harum nulla accusantium, ipsa deserunt! Quos dicta voluptate praesentium error nemo commodi labore sit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</div>

           <div>
            <img src={rightimg} className= 'w-[600px] h-[350px] bg-cover'   alt="" />
           </div> 

            
        </div>
    </div>
  )
}

export default Aboutus
