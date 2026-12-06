"use client";

import Link from "next/link";
import { useState } from "react";

const MOCK_ARTICLES = [
  { title: "Bronz pre slovenské reprezentantky na EuroHockey 5s U16", slug: "bronz-eurohockey-u16" },
  { title: "Rozhodca Michal Korim absolvoval medzinárodný seminár", slug: "korim-u4e-seminar" },
  { title: "Šarlota Medviková v Youth Leadership Committee", slug: "medvikova-youth-leadership" },
  { title: "Program Olympiáda 2036 rozvíja slovenský hokej", slug: "program-olympiada-2036" },
  { title: "Ženská reprezentácia na Indoor Championship II", slug: "zenska-rep-indoor" },
];

export function RychleOdkazy() {
  const [period, setPeriod] = useState<"day" | "week" | "month">("week");

  return (
    <div className="flex flex-col gap-4">
      {/* Najčítanejšie */}
      <div>
        <h3 className="font-garet font-bold italic text-[#051937] uppercase mb-3" style={{ fontSize: "14px", letterSpacing: "0.04em" }}>
          Najčítanejšie
        </h3>
        <div className="flex items-center gap-0 mb-3" style={{ borderBottom: "1px solid rgba(1,45,116,0.08)" }}>
          {([
            { key: "day" as const, label: "Deň" },
            { key: "week" as const, label: "Týždeň" },
            { key: "month" as const, label: "Mesiac" },
          ]).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setPeriod(tab.key)}
              className="font-bold uppercase transition-all px-3 py-2"
              style={{
                fontSize: "10px",
                letterSpacing: "0.08em",
                color: period === tab.key ? "#051937" : "#94a3b8",
                borderBottom: period === tab.key ? "2px solid #051937" : "2px solid transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col">
          {MOCK_ARTICLES.map((a, i) => (
            <Link
              key={i}
              href={`/novinky/${a.slug}`}
              className="flex items-start gap-3 py-2.5"
              style={{ borderBottom: i < MOCK_ARTICLES.length - 1 ? "1px solid rgba(1,45,116,0.06)" : undefined }}
            >
              <span className="font-garet font-bold italic text-[#012d74] shrink-0" style={{ fontSize: "14px", width: "20px" }}>
                {i + 1}.
              </span>
              <span className="font-semibold text-[#051937] leading-snug" style={{ fontSize: "12px" }}>
                {a.title}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Banners */}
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
