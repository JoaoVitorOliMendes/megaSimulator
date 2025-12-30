import Image from "next/image";
import MegaGridClient from "@/components/MegaGrid/MegaGridClient";

export default async function Home() {
  return (
    <div className="mainGrid flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <MegaGridClient />
    </div>
  );
}
