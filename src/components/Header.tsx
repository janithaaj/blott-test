import Image from "next/image";

export const Header = () => {
  return (
    <header className="flex justify-center pt-8 pb-6 md:pt-10 md:pb-8">
      <a
        href="/"
        className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black rounded"
        aria-label="BLOTT home"
      >
        <Image
          src="/logo.png"
          alt=""
          width={120}
          height={36}
          className="h-8 w-auto md:h-9"
          priority
        />
      </a>
    </header>
  );
};
