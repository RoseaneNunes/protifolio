import Image from "next/image";

interface cartaProps {
  imagem: string;
  titulo: string;
  icon3d: React.ReactNode;
}

export function Carta({ imagem, titulo, icon3d }: cartaProps) {
  return (
    <section className="group bg-[url(/carta.svg)] z-30 w-[201px] h-[284px] pt-10  grid justify-center object-center  group-hover:rotate-x-[-30deg] ">
      <Image src={imagem} alt="carta  " width={150} height={150} className="z-40   group-hover:hidden " />
      <strong className="text-black z-40 text-center group-hover:hidden">{titulo}</strong>
       <div 
        className="absolute inset-0 flex items-center justify-center h-[200px] pt-16 overflow-hidden bg-opacity-50 
                   opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        {icon3d}
      </div>
    </section>
  );
}
