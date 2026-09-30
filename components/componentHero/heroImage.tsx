import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden shadow-xl mx-auto">
      <Image
        src={"/images/edo-priyatna.jpg"}
        alt="Edo Priyatna - Fullstack Software Engineer & Systems Administrator"
        title="Edo Priyatna"
        fill
        sizes="(max-width: 640px) 320px, 384px"
        className="object-cover rounded-full grayscale transition-all duration-300 -rotate-20"
        style={{ objectPosition: "center 35%" }}
        priority
        loading="eager"
        quality={85}
        fetchPriority="high"
      />
    </div>
  );
}
