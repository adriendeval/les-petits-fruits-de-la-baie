import TitreGalerie from './../components/galerie/sections/titre-galerie';
import ListeImages from './../components/galerie/sections/liste-images';
import Head from 'next/head';

export default function Galerie() {
    return (
        <div>

            <Head>
                <title>Galerie photos de nos produits - Les Petits Fruits de la Baie</title>
            </Head>

            <TitreGalerie />

            <ListeImages />

        </div>
    );
}