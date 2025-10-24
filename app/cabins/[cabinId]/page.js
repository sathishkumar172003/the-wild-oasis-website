import CabinDetails from "@/app/_components/CabinDetails";
import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { EyeSlashIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import { Suspense } from "react";

export async function generateMetadata({params}) {
  const {name} = await getCabin(params.cabinId);
  return {
    title: `Cabin ${name}`
  }
}

// tell next.js what are the possible values for the cabin id.
export async function generateStaticParams() {
    const cabins  = await getCabins();
    return cabins.map(cabin => ({
      cabinId: String(cabin.id)
    }));
} 

export default async function Page({params}) {


  const cabin = await getCabin(params.cabinId);


  // const settings = await getSettings();
  // const bookings = await getBookedDatesByCabinId(params.cabinId);





  return (
    <div className="max-w-6xl mx-auto mt-8">
    
    <CabinDetails cabin={cabin} />
      <div>
        <h2 className="text-5xl font-semibold text-center">
          Reserve {cabin.name} today . Pay on arrival.
        </h2>
      {/* bookings */}
      <Suspense fallback={<Spinner />}>
      <Reservation cabin={cabin} />
      </Suspense>
      </div>
    </div>
  );
}
