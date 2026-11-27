import { useRef } from "react";

const ScrollContent = () => {
  const homeRef = useRef("")
  const aboutRef = useRef("")
  const contactRef = useRef("")

  const handleClick = (Ref)=>{
Ref.current.scrollIntoView({
  behavior: "smooth"
})
  }
  return (
    <>
      <div className="flex justify-center items-center gap-10 p-2">
        <button onClick={() => handleClick(homeRef)} className="bg-yellow-400 p-2">Home</button>
        <button onClick={() => handleClick(aboutRef)} className="bg-red-400 p-2">About</button>
        <button onClick={() => handleClick(contactRef)} className="bg-green-400 p-2">Contact</button>
      </div>
      <section ref={homeRef}  className="h-screen bg-yellow-100 p-10 text-center">
        <h1>Home</h1>
        <p>Welcome to Home Section</p>
      </section >
      <section ref={aboutRef}  className="h-screen bg-red-100 p-10 text-center">
        <h1>About</h1>
        <p>Welcome to about Section</p>
      </section>
      <section ref={contactRef}  className="h-screen bg-green-100 p-10 text-center">
        <h1>Contact</h1>
        <p>Welcome to Contact Section</p>
      </section>
      <div>
        <button onClick={()=>handleClick(homeRef)} className="bg-black text-white p-2 rounded-3xl fixed bottom-5 right-10">Back To</button>
      </div>
    </>
  );
};

export default ScrollContent;