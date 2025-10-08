
import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

export default function Doll() {
  return (
    <main className="absolute bottom-3 right-2 size-64 ">
      <Spline
        scene="https://prod.spline.design/ogi6W2JzCwhlJEuF/scene.splinecode" 
       
      />
    </main>
  );
}

export  function Doll2(){
  return(
     <main className="absolute bottom-3 right-0 size-[1000px]">
      <Spline
        scene="https://prod.spline.design/4Fm0z5HdaNvcHLwb/scene.splinecode" 
       
      />
    </main>
  )
}

export  function Next(){
  return(
     <main className=" h-[1000px] ">
      <Spline
        scene="https://prod.spline.design/Vdf9eO5P7Z6v8yUZ/scene.splinecode" 
       
      />
    </main>
  )
}