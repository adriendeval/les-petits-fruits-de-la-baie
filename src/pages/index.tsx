import TitreAccueil from "@/components/accueil/sections/titre-accueil";
import Presentation from "@/components/accueil/sections/presentation"
import RetrouvezNous from "@/components/accueil/sections/retrouvez-nous";
import NosActivites from './../components/accueil/sections/nos-activites';
import AvisGoogle from "@/components/accueil/sections/avis-google";

import Head from "next/head";
import CarteContact from "@/components/accueil/sections/carte-contact";


export default function Home() {
  return (
    <div>
      
      <Head>
        <title>Producteur de fruits en Bretagne - Les Petits Fruits de la Baie</title>
      </Head>

      <TitreAccueil />

      <Presentation />

      <RetrouvezNous />

      <NosActivites />

      <AvisGoogle />

      <CarteContact />

    </div>
  );
}