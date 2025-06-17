import type { AppProps } from "next/app";
import "@/styles/globals.css";
import { TheNavBar } from "@/components/TheNavBar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Clock } from "lucide-react";
import Head from "next/head";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`antialiased pt-20`}>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap" rel="stylesheet" />
      </Head>
      <TheNavBar />
      <Component {...pageProps} />
      <Popover>
        <PopoverTrigger asChild>
          <button className="fixed bottom-4 left-4 px-4 py-2 font-semibold bg-white text-emerald-500 rounded-lg shadow-lg hover:bg-emerald-500 hover:text-white transition-colors z-[999] border-3 border-emerald-500 cursor-pointer flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <span className="leading-none">Horaires</span>
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-64 fixed bottom-16 -left-16 bg-white p-4 shadow-xl rounded-lg z-[999] items-center  justify-center">
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-2xl text-center">Horaires</h4>
            <p className="text-md text-gray-800 text-center">
              <b className="text-lg block">Du Lundi au Vendredi</b>
              De 10h00 à 12h00<br />
              De 15h00 à 18h30<br />
              <b className="text-lg block mt-2">Samedi et Dimanche</b>
              Fermé
            </p>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}