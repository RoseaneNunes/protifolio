import Image from "next/image";
import arame from "../../public/arame.svg";
import galaxy from "../../public/galaxy.svg";
import recorte from "../../public/recorte.svg";
import flor from "../../public/flor.svg";
import taxinha from "../../public/taxinha.svg";
import { Header } from "@/components/header";
import { Carta } from "@/components/carta";
import { Doll2, Next } from "@/components/boneco";

export default function SkillsPage() {
  return (
    <section className="w-full relative h-full bg-[url('/fundo.svg')] bg-cover flex ">
      <Image src={arame} alt="arame" className="h-screen  " />
      <Header />
      <div className="w-full  h-screen relative z-0 mt-10 flex overflow-hidden   ">
        <Image
          src={galaxy}
          alt="arame"
          className="h-screen z-10  absolute  scale-x-200 scale-y-125 right-[-5vw] "
        />
        <Image
          src={recorte}
          alt="arame"
          className="absolute  h-screen w-1/2 z-20"
        />
        <Image
          src={taxinha}
          alt="arame"
          className="absolute top-10 left-1/4 z-30"
        />
        <Image
          src={flor}
          alt="arame"
          className="absolute bottom-5 left-[-15px] z-30"
        />
        <div className="grid absolute left-32 top-40"> <Carta imagem="/next.png" titulo="Next" icon3d={<Next/>} /></div>
       
      </div>
    </section>
  );
}
