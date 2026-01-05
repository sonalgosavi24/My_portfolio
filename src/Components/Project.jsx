function Project(){
    return(
        <>
        <div className="bg-gray-300 p-10">
            <h1 id="project" className="text-4xl font-bold text-center text-gray-900 mb-5">Projects</h1>

         <div className=" p-2 flex gap-2 justify-between whitespace-nowrap">
            
            <div className="w-1/2 rounded-2xl bg-white p-6 m-5">
                <img 
                src="./Media/doc.jpg"
                p-4 m-4
                />

                <h1 className="text-3xl p-5 font-bold">Doctors Appointment Booking Website</h1>
                <p className="px-4">A responsive web application that allows users to book doctor appointments online.<br/>The system simplifies appointment scheduling and improves patient-doctor interaction</p>
                <h1 className="p-5 font-bold text-2xl text-teal-600">HTML, CSS, JavaScript</h1>
                <div className="p-5">
                    <a href="https://sonalgosavi24.github.io/DoctorsAppointment/" className="bg-blue-500 px-15 py-4 m-5 rounded-2xl hover:text-blue-600 hover:bg-white hover:border-2 border-blue-600"> Live Link</a>
                    <a href="https://github.com/sonalgosavi24/DoctorsAppointment.git" className="px-13 py-4 rounded-2xl border-2 border-blue-600 hover:bg-blue-500 hover:text-amber-50">Source code</a>
                </div>
            </div>
                




           <div className="w-1/2 rounded-2xl bg-white p-5 m-5">
                <img 
                src="./Media/t.jpg"
                />

                <h1 className="text-3xl p-5 font-bold">Task Manager Web Application</h1>
                <p className="px-4">A simple and responsive Task Manager application that helps users add, complete, and <br/>delete daily tasks. The app stores data in local storage so tasks remain saved even after<br/> refreshing the page.</p>
                <h1 className="p-5 font-bold text-2xl text-teal-600">Reactjs, Tailwind-CSS, JavaScript</h1>
                <div className="p-5">
                    <a href="https://sonalgosavi24.github.io/TaskManager/" className="bg-blue-500 px-15 py-4 m-5 rounded-2xl hover:text-blue-600 hover:bg-white hover:border-2 border-blue-600"> Live Link</a>
                    <a href="https://github.com/sonalgosavi24/TaskManager.git" className="px-13 py-4 rounded-2xl border-2 border-blue-600 hover:bg-blue-500 hover:text-amber-50">Source code</a>
                </div>
            </div>
          </div>
        </div>

        </>
 
    );
}
export default Project