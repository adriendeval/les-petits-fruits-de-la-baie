import TitreAccueil from "@/components/accueil/sections/titre-accueil";
import Presentation from "@/components/accueil/sections/presentation"
import RetrouvezNous from "@/components/accueil/sections/retrouvez-nous";
import NosActivites from './../components/accueil/sections/nos-activites';
import AvisGoogle from "@/components/accueil/sections/avis-google";
import CarteContact from "@/components/accueil/sections/carte-contact";
import NousContacter from "@/components/accueil/sections/nous-contacter";
import Head from "next/head";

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

      <NousContacter />

    </div>
  );
}