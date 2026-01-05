function Hero(){
      return(
    <>
    <header className=" container bg-gradient-to-tr from-pink-500 via-purple-500 via-slate-800 to-slate-700 relative overflow-hidden text-amber-50 pb-5 pt- py-4 flex items-center justify-between">
        <div class="px-60 pt-15">
            
            <br />
            <h1 class="text-3xl">Hi I'm <span class="font-bold text-blue-300">Sonal Gosavi</span></h1>
            <h1 class="font-bold text-blue-300 text-7xl pt-10 pb-10">Web Developer</h1>
            <p className="text-xl text-gray-300 mb-8">
                Building modern web applications with React, Tailwindcss, and modern technologies
            </p><br/>
            


            <div class="pb-40">
                <br /><br />
                <a href="#project" class=" text-black bg-blue-300 shadow rounded-lg px-9 py-4 mr-15 ml-1 hover:bg-transparent hover:border-2 border-blue-300 hover:text-white ">Project</a>
                <a href="./Media/Resume.pdf" download class="shadow rounded-lg px-9 py-4 border-2 border-blue-300 hover:bg-blue-300 hover:text-black transition-colors hover:border-0">Resume</a>
                
            </div>
         </div>
        <img 
            src="https://png.pngtree.com/png-vector/20200713/ourmid/pngtree-web-development-concept-flat-design-png-image_2303316.jpg"
                 class="size-70 float-right mr-35 mt-9  p-2 rounded-full object-cover border-4 drop-shadow-[0_0_8px_#00ffff] " 
                ></img>
     </header>
     

        <section id="about" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Background</h3>
              <p className="text-gray-600 mb-5">
                Hi, I’m Sonal Gosavi.  
                I’m a BCA student and a passionate Frontend Developer.  
                I enjoy building clean, responsive, and user-friendly websites using
                HTML, CSS, Tailwind CSS, JavaScript, and React.<br/><br/>

                I love turning ideas into real web experiences and continuously
                earning new technologies to improve my skills.
                Currently, I’m focusing on strengthening my React and frontend
                development knowledge.

                I’m looking for opportunities where I can learn, grow, and contribute
                as a frontend developer.
            </p>
            </div>
            <img 
            src="./Media/me.jpg"
            className="p-5 size-120"
            />
          </div>
        </div>
      </section>

    
   

      
    </>   
    );
}
export default Hero