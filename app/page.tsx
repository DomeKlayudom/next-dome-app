
export default function Home() {
  return (
    <div>
      <h1 className="text-5xl self-start ml-6">
        <span className="text-white mr-2">Lets Work</span>
        <span className="text-orange-500">Together</span>
      </h1>
      <div className="text-5xl self-start ml-6 mt-5">
        <h2>
          <span>Hi From</span>
          <span className=" text-orange-500 ml-2 mr-2">Dome</span>
          <span>,</span>
        </h2>
        <h2>
          <span>
            Interactive Designer & Fullstack
          </span>
        </h2>
        <h2>
          <span>Web Developer</span>
        </h2>
      </div>
      <div className="text-2xl self-start ml-6 mt-5 text-gray-500" >
        <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et explicabo placeat incidunt aperiam nesciunt? Consequuntur provident ullam sapiente tenetur veniam, rem voluptates quod quia repellendus voluptate ad officia. Rerum, suscipit?</h3>
      </div>

      <div className="flex space-x-12 self-start ml-6 mt-10">

        <div className="flex flex-col items-center ">
          <span className="text-orange-500 text-5xl ">3+</span>
          <span className="text-gray-500 text-sm mt-2">
            Years of <br /> Experience
          </span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-orange-500 text-5xl ">10+</span>
          <span className="text-gray-500 text-sm mt-2">
            Projects <br /> Completed
          </span>
        </div>
      </div>


    </div>

  );
}
