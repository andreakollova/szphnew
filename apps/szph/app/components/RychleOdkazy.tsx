import Link from "next/link";

export function RychleOdkazy() {
  return (
    <div className="flex flex-col gap-3">
      <Link
        href="/zacni-hrat"
        className="block px-5 py-4"
        style={{ borderRadius: "3px", background: "#051937" }}
      >
        <h3 className="font-garet font-bold italic text-white leading-tight" style={{ fontSize: "16px" }}>
          CHCEM ZAČAŤ HRAŤ
        </h3>
        <p className="text-white/60 mt-1 font-semibold" style={{ fontSize: "10px" }}>
          Nájdi klub a pridaj sa k tímu
        </p>
      </Link>

      <Link
        href="/eshop"
        className="block px-5 py-4"
        style={{ borderRadius: "3px", background: "#d80027" }}
      >
        <h3 className="font-garet font-bold italic text-white leading-tight" style={{ fontSize: "16px" }}>
          OFICIÁLNY E-SHOP
        </h3>
        <p className="text-white/80 mt-1 font-semibold" style={{ fontSize: "10px" }}>
          Dresy, merch a vybavenie
        </p>
      </Link>
    </div>
  );
}
