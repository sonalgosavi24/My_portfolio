function Header(){
    return(
    <>
    <header class=" bg-gray-900 text-amber-50 px-5 pt-4 pb-2 flex items-center justify-between ">
     <ul class="space-x-25 ">
        <a href="#home"><img src="https://i.pinimg.com/564x/93/d3/e3/93d3e31639a4d07613de9dccdc8bd5e8.jpg"  class="size-12 float-left ml-10 mr-150 rounded-full" ></img></a>
        <a href="#home" class=" hover:underline font-bold hover:drop-shadow-[0_0_5px_#00ffff] hover:text-blue-100 "> Home</a>
        <a href="#about" class=" hover:underline font-bold hover:drop-shadow-[0_0_7px_#00ffff] hover:text-blue-100"> About</a>
        <a href="#skills" class=" hover:underline font-bold hover:drop-shadow-[0_0_7px_#00ffff] hover:text-blue-100">Skills</a>
        <a href="#project" class=" hover:underline font-bold hover:drop-shadow-[0_0_7px_#00ffff] hover:text-blue-100">Project</a>
        <a href="#contact" class=" hover:underline font-bold hover:drop-shadow-[0_0_7px_#00ffff] hover:text-blue-100">Contact</a>

     </ul>
     </header>
    </>   
 );
}
export default Header

