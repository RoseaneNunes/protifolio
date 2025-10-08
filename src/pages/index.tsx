import Image from "next/image";
import arame from '../../public/arame.svg'
import manchaDeTinta from '../../public/manchaDeTinta.svg'
import { Header } from "@/components/header";
import Doll from "@/components/boneco";
import { ArrowRight } from "lucide-react";
import Link from "next/link";


export default function Home() {
  return (
    <section className="w-screen h-screen bg-[#D8D8D8] flex  items-center justify-between text-black">
        <Image src={arame} alt="arame" className="h-screen  z-20" />
         <nav>
      <Link href="/skils" className=" absolute top-2 right-4"><ArrowRight size={40}/></Link> 
      </nav>
    
       
      <div className="w-[903px] left-5 h-screen bg-[url('/folha.svg')] absolute z-10  flex items-center"></div>
      <Header/>
      <div className="z-10 ">
        <div className=" bg-[url('/tiraDePapel.svg')] bg-center h-[108px] w-[531px] pl-5"  >
          <strong className="">
            <h2 className="text-[22px]">Ola, Sou</h2>
            <h1 className="text-[38px] ">Roseane Nunes Dos Anjos</h1>
          </strong>
        </div>
        <h1 className=" w-[536px] text-[30px] text-black  pt-40">
          Sou Roseane Nunes, pernambucana, 20 anos, apaixonada por tecnologia
          desde pequena, quando meu pai se tornou proprietário de uma lan house.
          Atualmente faço parte da knex consultoria jr, onde ocupo o cargo de
          desenvolvedora Frontend.
        </h1>
        <Doll />
      </div>
      <div className="relative w-[900px] h-[649px] grid place-content-center  ">
      <Image src={manchaDeTinta} alt="teste" className="absolute z-0"/>
        <Image  src="https://github.com/RoseaneNunes.png"  alt="imagem de perfil" width={483} height={483} className="rounded-full z-10"/>
      </div>
      
    </section>
  );
}
