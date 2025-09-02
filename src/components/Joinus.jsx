
const Joinus = () => {


  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-2xl text-center mt-6 font-semibold">
        How to Join Us?
      </h1>

      {/* Description */}
      <p className="text-center mt-4 max-w-3xl mx-auto">
        Our fully-equipped fitness center, located in Rawalpindi, Pakistan,
        offers a dynamic environment where passion meets discipline. With
        certified trainers, personalized workout programs, and a supportive
        community, we're committed to helping you reach your highest
        potential. <br />
        Through our online coaching services, you can access expert guidance,
        tailored workout plans, and nutrition strategies — all from the
        comfort of your home, anywhere in the world.
        <br />
        <br />
        To Join us, fill the form below:
      </p>

      {/* Left & Right Form Section */}
      <div className="flex flex-wrap justify-center mt-10">
        {/* Left Form */}
        <form className="w-2/4 flex flex-col items-center">
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl"
            type="text"
            placeholder="Name"
          />
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl"
            type="email"
            placeholder="Email"
          />
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl appearance-none 
            [&::-webkit-outer-spin-button]:appearance-none 
            [&::-webkit-inner-spin-button]:appearance-none"
            type="number"
            placeholder="Phone Number"
          />
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl"
            type="text"
            placeholder="City"
          />
          <input
            className="m-3 w-3/4 p-3 bg-[#ff4500] text-white rounded-xl cursor-pointer"
            type="submit"
            value="Submit"
          />
        </form>

        {/* Right Form */}
        <form className="w-2/4 flex flex-col items-center">
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl"
            type="number"
            placeholder="Age"
          />
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl appearance-none 
            [&::-webkit-outer-spin-button]:appearance-none 
            [&::-webkit-inner-spin-button]:appearance-none"
            type="number"
            placeholder="Height"
          />
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl appearance-none 
            [&::-webkit-outer-spin-button]:appearance-none 
            [&::-webkit-inner-spin-button]:appearance-none"
            type="number"
            placeholder="Weight"
          />
          <input
            className="m-3 w-3/4 p-3 bg-[#313030] text-white rounded-xl"
            type="text"
            placeholder="Goals"
          />
         
        </form>
      </div>
    </div>
  );
};

export default Joinus;



