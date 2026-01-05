function Skills() {
  return (
    <>
      <section className="bg-gray-300 p-30 py-10"  >
        
        <h1
          id="skills"
          className="text-4xl font-bold text-center text-blue-900 mb-12"
        >
          Skills
        </h1>

        <div className="flex gap-6 justify-between whitespace-nowrap">

          {/* Skill Card */}
          <div className="flex items-center gap-10 bg-white p-4 rounded-xl w-1/3 hover:scale-105 hover:shadow-2xl">
            <img
              src="https://www.shutterstock.com/image-vector/web-development-coding-bootcamp-line-260nw-1364840246.jpg"
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div>
              <h1 className="font-semibold text-lg pt-2.5">Frontend Developer</h1>
              <p className="text-sm text-gray-600">
                Building responsive and interactive UI
              </p>
                <div className="p-2 m-6 flex items-center justify-between ">
                    <p className="bg-gray-200 text-sm rounded-2xl px-5"> HTML</p>
                    <p className="bg-gray-200 text-sm rounded-2xl px-5">CSS</p>
                 </div>
                 <div className="p-2 m-2 flex items-center justify-between ">
                    <p className="bg-gray-200 text-sm rounded-2xl px-4" >Javascript</p>
                    <p className="bg-gray-200 text-sm rounded-2xl px-4" >Reactjs</p>
                 </div>
            </div>
          </div>

          {/* Skill Card */}
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl w-1/3 hover:scale-105 hover:shadow-2xl">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3667/3667919.png"
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div>
              <h1 className="font-semibold text-lg">Backend Developer</h1>
              <p className="text-sm text-gray-600">
                Building scalable server-side logic
              </p>
                <div className="p-2 m-5 flex items-center justify-between ">
                    <p className="bg-gray-200 text-sm rounded-2xl px-2"> Nodejs</p>
                    <p className="bg-gray-200 text-sm rounded-2xl px-2">Django</p>
                </div>

            </div>
          </div>

          {/* Skill Card */}
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl w-1/3 hover:scale-105 hover:shadow-2xl">
            <img
              src="https://static.thenounproject.com/png/5079138-200.png"
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div>
              <h1 className="font-semibold text-lg">Database Management</h1>
              <p className="text-sm text-gray-600">
                Managing structured application data
              </p>
              <div className="p-
                 m-5 flex items-center justify-between ">
                    <p className="bg-gray-200 text-sm rounded-2xl px-2">MySQL</p>
                    
                </div>
            </div>
          </div>
          

        </div>
      </section>
    </>
  );
}

export default Skills;