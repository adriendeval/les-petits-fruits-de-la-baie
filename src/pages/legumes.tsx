import BesoinInformations from '@/components/legumes/sections/besoin-informations';
import TitreLegumes from '@/components/legumes/sections/titre-legumes';
import VenteLegumes from '@/components/legumes/sections/vente-legumes';
import Head from 'next/head';

export default function Legumes() {
    return (
    <div>
        <Head>
            <title>Vente de légumes BIO</title>
        </Head>

        <TitreLegumes />

        <VenteLegumes />

        <BesoinInformations />

    </div>
    );
}