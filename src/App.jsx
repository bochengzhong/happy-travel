import { useMemo } from 'react';

const crew = [
  {
    name: 'Golden Tour Guide',
    description: 'A silhouette navigator with analog maps, velvet jackets, and a taste for midnight detours.',
  },
  {
    name: 'Retired Street Driver',
    description: 'Experienced in neon corners, quiet highways, and the kind of follow-me energy that feels eternal.',
  },
  {
    name: 'Mobile Photographer / Nanny Cam',
    description: 'Collects candid fragments, VHS flashes, and the slow unreality of the trip in motion.',
  },
];

const labels = ['camera', 'water', 'music', 'memories', 'midnight snacks', 'emotions'];

const schedule = [
  { date: '06.03', place: 'dream places' },
  { date: '06.05', place: 'TBD' },
  { date: '06.07', place: 'OCEAN' },
  { date: '06.09', place: 'LOST' },
];

function App() {
  const floatingStickers = useMemo(
    () => [
      ['NO RULES', 'VHS'],
      ['LAST STOP', 'ECHO'],
      ['ALL-NIGHT', 'UNDERGROUND'],
    ],
    []
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-black font-grotesk text-offwhite">
      <div className="pointer-events-none fixed inset-0 bg-grain opacity-40 mix-blend-screen" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,13,62,0.12),_transparent_30%),radial-gradient(circle_at_left,_rgba(33,150,243,0.14),_transparent_18%),linear-gradient(180deg,rgba(0,0,0,0.55),rgba(0,0,0,0.96))]" />
      <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(0,0,0,0.9),transparent)]" />

      <main className="relative z-10">
        <section className="relative min-h-screen overflow-hidden px-6 pb-24 pt-14 md:px-12 lg:px-24">
          <div className="absolute left-1/2 top-24 hidden h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(255,29,62,0.15),transparent_55%)] blur-3xl opacity-70 md:block" />
          <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(14,154,255,0.18),transparent_45%)] blur-3xl opacity-80" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),transparent_25%,rgba(0,0,0,0.9))]" />

          <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col justify-between gap-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-8">
                <div className="space-y-6">
                  <p className="text-sm uppercase tracking-[0.45em] text-chrome/70">A mysterious designer graduation road trip organization.</p>
                  <h1 className="text-[clamp(4rem,8vw,9rem)] leading-[0.82] tracking-[-0.08em] text-offwhite">GRAD TRIP 2026</h1>
                  <p className="max-w-xl text-3xl font-semibold leading-tight text-chrome/80">No return ticket.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 sm:items-center">
                  <div className="rounded-3xl border border-chrome/20 bg-white/5 p-6 backdrop-blur-xl">
                    <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">Time</p>
                    <p className="mt-3 text-xl font-semibold">TBD — Early June</p>
                  </div>
                  <div className="rounded-3xl border border-chrome/20 bg-white/5 p-6 backdrop-blur-xl">
                    <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">Location</p>
                    <p className="mt-3 text-xl font-semibold">TBD</p>
                  </div>
                  <div className="rounded-3xl border border-chrome/20 bg-white/5 p-6 backdrop-blur-xl sm:col-span-2">
                    <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">All Star</p>
                    <p className="mt-3 text-xl font-semibold">You, All</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <a href="#manifesto" className="inline-flex rounded-full border border-neonred px-8 py-4 text-sm uppercase tracking-[0.3em] text-neonred transition hover:bg-neonred/10">JOIN THE RIDE</a>
                  <a href="#archive" className="inline-flex rounded-full border border-chrome/30 bg-white/5 px-8 py-4 text-sm uppercase tracking-[0.3em] text-chrome transition hover:bg-white/10">ENTER ARCHIVE</a>
                </div>
              </div>
              <div className="relative hidden h-[420px] w-full max-w-3xl rounded-[3rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(17,32,73,0.55),rgba(0,0,0,0.55))] bg-cover bg-center p-6 shadow-[0_0_120px_rgba(0,0,0,0.35)] md:block">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center opacity-40 mix-blend-screen blur-sm" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/0" />
                <div className="absolute bottom-8 left-8 space-y-4 text-left text-sm text-chrome/80">
                  <div className="w-24 rounded-full bg-red-500/20 px-3 py-1 uppercase tracking-[0.4em]">late night</div>
                  <p>Blurred city lights streak across the glass as the SUV drifts through unknown avenues.</p>
                </div>
                <div className="absolute right-8 top-12 grid gap-3">
                  <span className="inline-flex rounded-full border border-neonred/40 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.35em] text-neonred">dream places</span>
                  <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.35em] text-offwhite">Night Highway</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute left-8 bottom-16 grid gap-4 text-xs uppercase tracking-[0.35em] text-chrome/70 md:left-16">
            {floatingStickers.map((sticker, index) => (
              <span
                key={index}
                className={`inline-flex w-[120px] justify-between rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-[0.68rem] opacity-90 shadow-glow ${index % 2 === 0 ? 'animate-float' : 'animate-none'}`}
              >
                <span>{sticker[0]}</span>
                <span className="text-neonred">{sticker[1]}</span>
              </span>
            ))}
          </div>
        </section>

        <section id="manifesto" className="relative overflow-hidden border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
          <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(0,0,0,0.4),transparent)]" />
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-12">
                <h2 className="text-[clamp(4rem,8vw,7rem)] leading-[0.86] tracking-[-0.1em] text-offwhite">WE DON’T TRAVEL.<br />WE FEEL</h2>
                <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-2xl">
                  {['No strict plans', 'No tourist traps', 'No becoming adults', 'No return ticket'].map((item) => (
                    <p key={item} className="text-lg text-chrome/80">— {item}</p>
                  ))}
                </div>
              </div>
              <div className="relative rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(17,34,73,0.5))] p-12 shadow-[0_70px_110px_-50px_rgba(0,0,0,0.75)]">
                <div className="absolute -right-12 top-12 h-32 w-32 rounded-full border border-neonred/20 bg-neonred/10 blur-2xl" />
                <div className="grid gap-5">
                  <p className="text-sm uppercase tracking-[0.45em] text-chrome/50">Manifesto</p>
                  <p className="text-3xl font-semibold leading-tight text-offwhite">A raw editorial frame that drifts between memory and motion.</p>
                  <p className="text-md text-chrome/70">The road is a camera lens, the night is an atmosphere, and the plan is to disappear into the alleyways between destinations.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">All Star</p>
                <h3 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-offwhite">The team behind the ride</h3>
                <p className="mt-4 max-w-xl text-sm uppercase tracking-[0.35em] text-chrome/60">更多信息等待揭晓</p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm uppercase tracking-[0.35em] text-chrome/70 backdrop-blur-xl">Mysterious. Cinematic. Untitled.</div>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {crew.map((member) => (
                <article key={member.name} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/60 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] transition hover:-translate-y-2 hover:border-neonred/50">
                  <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,29,62,0.12),transparent_35%)] opacity-0 transition group-hover:opacity-100" />
                  <span className="inline-flex rounded-full border border-neonred/30 bg-neonred/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-neonred">CLASSIFIED</span>
                  <h4 className="mt-8 text-3xl font-bold leading-tight tracking-[-0.05em] text-offwhite">{member.name}</h4>
                  <p className="mt-5 text-sm leading-7 text-chrome/70">{member.description}</p>
                  <div className="mt-8 grid gap-3 text-xs uppercase tracking-[0.35em] text-chrome/60">
                    <span>Vehicle whisperer</span>
                    <span>Analog eyes</span>
                    <span>Afterhours confidant</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">Vehicle</p>
                <h3 className="text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-offwhite">MOBILE HEADQUARTERS</h3>
                <p className="max-w-xl text-lg leading-8 text-chrome/70">A luxury SUV and business van hybrid imagined as the central studio for the trip. It carries sound, film, snacks, and the quiet gravity of the night.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {labels.map((label) => (
                    <span key={label} className="inline-flex items-center rounded-3xl border border-white/10 bg-black/40 px-5 py-4 text-sm uppercase tracking-[0.35em] text-chrome/70 shadow-glow">{label}</span>
                  ))}
                </div>
              </div>
              <div className="relative rounded-[3rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(2,18,47,0.9))] p-6 shadow-[0_50px_120px_rgba(0,0,0,0.4)]">
                <div className="absolute -left-12 top-10 h-24 w-24 rounded-full border border-neonred/30 bg-neonred/10 blur-2xl" />
                <div className="h-[420px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/70">
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.85))]" />
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518081461906-5472f6b11dfb?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-40 mix-blend-screen blur-sm" />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,20,0.95),rgba(10,10,20,0.25),rgba(10,10,20,0.95))]" />
                  <div className="relative flex h-full flex-col justify-between p-8 text-chrome/80">
                    <div className="space-y-2">
                      <span className="inline-flex rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.35em]">Mobile HQ</span>
                      <h4 className="text-4xl font-bold tracking-[-0.06em] text-offwhite">Luxury SUV meets editorial command center</h4>
                    </div>
                    <div className="grid gap-3 text-sm uppercase tracking-[0.35em] text-chrome/70">
                      <span>- Amplified audio rig</span>
                      <span>- Neon dashboard radar</span>
                      <span>- Cassette snack archive</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.6fr_0.4fr] lg:items-start">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">Timeline</p>
                <h3 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-offwhite">Departures from the known</h3>
                <p className="mt-6 max-w-xl text-lg leading-8 text-chrome/70">A departure board and neon metro map collapsed into a single schedule. Every stop is a mood, not a destination.</p>
              </div>
              <div className="rounded-[2.5rem] border border-white/10 bg-black/50 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl">
                <div className="grid gap-4">
                  {schedule.map((item, index) => (
                    <div key={item.date} className="grid gap-2 rounded-3xl border border-white/5 bg-white/5 px-5 py-4 transition hover:border-neonred/40 hover:bg-white/10">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-chrome/50">
                        <span>{item.date}</span>
                        <span className="text-neonred">Gate {String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <p className="text-3xl font-semibold tracking-[-0.03em] text-offwhite">{item.place}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="archive" className="relative border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
          <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,rgba(0,0,0,0.9),transparent)]" />
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">Memory Archive</p>
                <h3 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-offwhite">Polaroids, receipts, tickets, and traces.</h3>
              </div>
              <p className="max-w-xl text-chrome/70">A tactile collection of lost receipts, folding maps, and blurred snapshots pulled from the back seat.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {['POLAROID', 'RECEIPT', 'TICKET', 'MAP', 'CASSETTE', 'BLURRY'].map((label, idx) => (
                <div key={label} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.18)] transition hover:-translate-y-2 hover:bg-white/10">
                  <div className="absolute -right-8 top-6 h-24 w-24 rounded-full bg-neonred/10 blur-2xl opacity-70" />
                  <div className="relative space-y-4">
                    <div className="inline-flex rounded-full border border-chrome/20 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.35em] text-chrome/60">{label}</div>
                    <div className="h-40 rounded-3xl bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(12,19,38,0.92))] p-4 text-sm text-chrome/70">
                      <p className="mb-4 text-xs uppercase tracking-[0.35em] text-chrome/50">Fragment</p>
                      <p className="leading-7">Grainy snapshots, written tickets, and a worn corner of a map that still smells like midnight rain.</p>
                    </div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-chrome/60">
                      <span>RAW</span>
                      <span>35mm</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-white/10 px-6 py-28 md:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">Ending</p>
            <h2 className="mt-8 text-[clamp(3rem,7vw,6rem)] leading-[0.88] tracking-[-0.08em] text-offwhite">THANK YOU FOR NOT GROWING UP.</h2>
            <p className="mx-auto mt-8 max-w-2xl text-xl leading-9 text-chrome/70">See you somewhere on the road.</p>
            <div className="mt-14 inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm uppercase tracking-[0.35em] text-chrome/80 backdrop-blur-xl shadow-glow">
              <span>Ride Mode Engaged</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
