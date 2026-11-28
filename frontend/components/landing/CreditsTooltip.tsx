"use client";

import { Tooltip } from "@heroui/react";
import { useRef, useState } from "react";

import { credits } from "@/constant/credits.constant";

export default function CreditsTooltip() {
  const [open, setOpen] = useState(false);
  // Tooltip react-aria menutup diri saat trigger ditekan; simpan status sebelum
  // ditekan agar ketukan di layar sentuh bisa membuka dan menutup (toggle)
  const wasOpen = useRef(false);

  return (
    <Tooltip
      isDismissable
      showArrow
      classNames={{ content: "p-0" }}
      content={
        <div className="max-w-xs px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Tim GeoAI Peduli
          </p>
          <ul className="mt-2 space-y-1.5">
            {credits.map((person) => (
              <li key={person.name} className="text-xs leading-snug text-slate-500">
                {person.prefix && <>{person.prefix} </>}
                <span className="text-sm font-semibold text-slate-900">
                  {person.name}
                </span>
                {person.suffix && <>, {person.suffix}</>}
              </li>
            ))}
          </ul>
        </div>
      }
      isOpen={open}
      placement="bottom-end"
      onOpenChange={setOpen}
    >
      <button
        className="rounded-lg px-3 py-2 text-white/80 transition hover:bg-white/10 hover:text-white"
        type="button"
        onClick={() => setOpen(!wasOpen.current)}
        onPointerDown={() => {
          wasOpen.current = open;
        }}
      >
        Tim
      </button>
    </Tooltip>
  );
}
