import Link from "next/link";
import Image from "next/image";
import { MainNav } from "@/components/main-nav";

//RSC-React server component
//SSR - Enabled by default
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <MainNav />
      <main className="flex flex-col justify-center items-center gap-4 flex-12 text-4xl py-16">
        This is Home Page
        <Link
          href="/movies"
          className="text-white text-sm bg-black p-4 rounded-full "
        >
          Got to Movies Page
        </Link>
        <div>
          <Image src="/assets/img.jpg" alt="Image01" width={500} height={300} />
        </div>
      </main>
    </div>
  );
}
