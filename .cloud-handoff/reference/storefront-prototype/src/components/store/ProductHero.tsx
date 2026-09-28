import { BookOpen, Footprints, Map, UsersRound } from "lucide-react";

const themes = [
  {
    title: "Start safely",
    text: "Begin with weight, distance, and pacing that fit your current life.",
    icon: Footprints,
  },
  {
    title: "Learn the basics",
    text: "Use plain guides before buying more equipment or adding complexity.",
    icon: BookOpen,
  },
  {
    title: "Build outdoor confidence",
    text: "Turn walking with weight into a practical skill, not an identity costume.",
    icon: Map,
  },
  {
    title: "Join others",
    text: "Support local walks, shared effort, and useful community routines.",
    icon: UsersRound,
  },
];

export default function ProductHero() {
  return (
    <section className="border-b border-stone-200 bg-[#f7f5ef]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] md:py-18">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-emerald-800">
            Rucking Revolution resources
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-stone-950 sm:text-5xl">
            Practical guides for normal people becoming more capable outdoors.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
            Find beginner guides, training plans, field notes, and simple tools for carrying
            weight safely, building endurance, and joining community walks without costume-like
            fitness branding or influencer noise.
          </p>
        </div>

        <div className="self-end rounded-md border border-stone-300 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-stone-950">Resource path</h2>
          <ol className="mt-4 space-y-3 text-sm text-stone-700">
            <li className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-semibold text-white">
                1
              </span>
              <span>Learn the basics before adding weight, distance, or equipment.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-semibold text-white">
                2
              </span>
              <span>Use a plan that fits your capacity and leaves room for recovery.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-semibold text-white">
                3
              </span>
              <span>Join or organize walks that make the habit easier to sustain.</span>
            </li>
          </ol>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-px border-t border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-4">
        {themes.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-[#fbfaf6] px-4 py-5 sm:px-6">
              <Icon className="h-5 w-5 text-emerald-800" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-semibold text-stone-950">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-stone-600">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
