import Link from "next/link";
import Image from "next/image";

export function RychleOdkazy() {
  return (
    <div className="flex flex-col gap-3">
      {/* Začni hrať */}
      <Link
        href="/zacni-hrat"
        className="block relative overflow-hidden"
        style={{ borderRadius: "3px", height: "180px" }}
      >
        <Image
          src="/images/mega-reprezentacia.webp"
          alt="Začni hrať"
          fill
          className="object-cover"
          style={{ objectPosition: "center 35%" }}
          sizes="320px"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(1,45,116,0.95) 0%, rgba(1,45,116,0.7) 55%, rgba(1,45,116,0.35) 90%)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-garet font-bold italic text-white leading-tight mb-3" style={{ fontSize: "18px" }}>
            Začni hrať pozemný hokej!
          </h3>
          <span
            className="inline-flex items-center gap-1 px-5 py-2.5 font-extrabold text-[#051937]"
            style={{ fontSize: "11px", background: "#ffffff", borderRadius: "20px", letterSpacing: "0.04em" }}
          >
            Začať hrať
            <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </span>
        </div>
      </Link>

      {/* Eshop */}
      <Link
        href="/eshop"
        className="block relative overflow-hidden"
        style={{ borderRadius: "3px", height: "180px" }}
      >
        <Image
          src="/images/eshop-banner.webp"
          alt="Oficiálny eshop"
          fill
          className="object-cover"
          sizes="320px"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(1,45,116,0.95) 0%, rgba(1,45,116,0.7) 55%, rgba(1,45,116,0.35) 90%)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-garet font-bold italic text-white leading-tight mb-3" style={{ fontSize: "18px" }}>
            Oficiálny e-shop
          </h3>
          <span
            className="inline-flex items-center gap-1 px-5 py-2.5 font-extrabold text-[#051937]"
            style={{ fontSize: "11px", background: "#ffffff", borderRadius: "20px", letterSpacing: "0.04em" }}
          >
            Zobraziť eshop
            <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </span>
        </div>
      </Link>
    </div>
  );
}
