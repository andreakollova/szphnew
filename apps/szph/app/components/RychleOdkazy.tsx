import Link from "next/link";
import Image from "next/image";

export function RychleOdkazy() {
  return (
    <div className="flex flex-col gap-3">
      {/* Začni hrať */}
      <Link
        href="/zacni-hrat"
        className="block overflow-hidden"
        style={{ borderRadius: "3px" }}
      >
        <div className="relative" style={{ height: "120px" }}>
          <Image
            src="/images/mega-reprezentacia.webp"
            alt="Začni hrať"
            fill
            className="object-cover"
            style={{ objectPosition: "center 25%" }}
            sizes="320px"
          />
        </div>
        <div style={{ height: 3, background: "linear-gradient(to right, #ffffff, #051937)" }} />
        <div className="px-5 py-4" style={{ background: "#051937" }}>
          <h3 className="font-garet font-bold italic text-white leading-tight" style={{ fontSize: "16px" }}>
            CHCEM ZAČAŤ HRAŤ
          </h3>
          <p className="text-white/60 mt-1 font-semibold" style={{ fontSize: "10px" }}>
            Nájdi klub a pridaj sa k tímu
          </p>
        </div>
      </Link>

      {/* Eshop */}
      <Link
        href="/eshop"
        className="block overflow-hidden"
        style={{ borderRadius: "3px" }}
      >
        <div className="relative" style={{ height: "120px" }}>
          <Image
            src="/images/eshop-banner.webp"
            alt="Oficiálny eshop"
            fill
            className="object-cover"
            style={{ objectPosition: "center 30%" }}
            sizes="320px"
          />
        </div>
        <div style={{ height: 3, background: "linear-gradient(to right, #ffffff, #d80027)" }} />
        <div className="px-5 py-4" style={{ background: "#d80027" }}>
          <h3 className="font-garet font-bold italic text-white leading-tight" style={{ fontSize: "16px" }}>
            OFICIÁLNY E-SHOP
          </h3>
          <p className="text-white/80 mt-1 font-semibold" style={{ fontSize: "10px" }}>
            Dresy, merch a vybavenie
          </p>
        </div>
      </Link>
    </div>
  );
}
