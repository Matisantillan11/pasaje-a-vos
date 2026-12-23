"use client";

import { KeyboardEvent, useRef, useState } from "react";
import TapedPhoto from "~/app/_components/taped-photo";
import { TRIP_DAYS } from "~/app/_constants/trip";
import { cn } from "~/utils/cn";

// The five days as journal pages: an ARIA tabs widget (roving tabindex,
// arrow/Home/End keys). Every panel is server-rendered, so the whole
// program stays in the HTML for search engines; inactive ones are `hidden`.
function TripDays() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectTab = (index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = TRIP_DAYS.length - 1;
    const keyToIndex: Record<string, number> = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    if (event.key in keyToIndex) {
      event.preventDefault();
      selectTab(keyToIndex[event.key]);
    }
  };

  return (
    <section
      id="los-5-dias"
      aria-labelledby="days-title"
      className="bg-brand-lilac-400 text-brand-plum-950"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <h2
          id="days-title"
          className="max-w-3xl text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.035em] text-balance"
        >
          5 días para bajar el ruido y abrir espacio a lo que querés ser
        </h2>
        <p className="mt-6 max-w-[38rem] text-lg leading-relaxed">
          Escuchar lo que necesitamos, expandirnos y crear en comunidad. Así se
          vive cada día del viaje.
        </p>

        <div
          role="tablist"
          aria-label="Días del viaje"
          className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0"
        >
          {TRIP_DAYS.map((day, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={day.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`dia-tab-${day.id}`}
                aria-selected={selected}
                aria-controls={`dia-panel-${day.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={handleKeyDown}
                className={cn(
                  "shrink-0 cursor-pointer rounded-t-xl px-5 pt-3 pb-2.5 text-left transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-plum-950",
                  selected
                    ? "bg-card text-card-foreground"
                    : "bg-brand-plum-900 text-brand-yellow-400 hover:bg-brand-plum-800",
                )}
              >
                <span className="block text-xs font-semibold tracking-[0.14em] uppercase">
                  Día {day.number}
                </span>
                <span className="block text-lg font-black">{day.name}</span>
              </button>
            );
          })}
        </div>

        {TRIP_DAYS.map((day, index) => (
          <div
            key={day.id}
            role="tabpanel"
            id={`dia-panel-${day.id}`}
            aria-labelledby={`dia-tab-${day.id}`}
            tabIndex={0}
            hidden={index !== activeIndex}
            className="rounded-b-2xl rounded-tr-2xl bg-card text-card-foreground shadow-[0_24px_48px_-20px_rgb(61_0_25/0.55)] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-plum-950"
          >
            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14 lg:p-14">
              <div>
                <h3 className="text-[clamp(2rem,4vw,3rem)] leading-none font-black tracking-[-0.03em]">
                  Día {day.number} · {day.name}
                </h3>
                <p className="mt-3 text-base font-semibold italic">
                  {day.date}
                </p>
                <p className="mt-5 max-w-[34rem] text-lg leading-relaxed font-semibold">
                  {day.intro}
                </p>
                <ol className="mt-8 space-y-4 border-l-2 border-primary pl-6">
                  {day.schedule.map((item) => (
                    <li key={item} className="relative text-lg leading-snug">
                      <span
                        aria-hidden="true"
                        className="absolute top-2 -left-[1.95rem] size-3 rounded-full bg-primary"
                      />
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
              <TapedPhoto
                src={day.photo.src}
                alt={day.photo.alt}
                width={1200}
                height={1600}
                sizes="(min-width: 1024px) 24rem, 85vw"
                tape={index % 2 === 0 ? "right" : "left"}
                className={cn(
                  "mx-auto w-full max-w-sm self-start",
                  index % 2 === 0 ? "rotate-2" : "-rotate-2",
                )}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TripDays;
