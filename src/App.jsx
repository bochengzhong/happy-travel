import { useState } from 'react';

const content = {
  en: {
    switchLabel: '中文',
    heroEyebrow: 'A graduation road trip for designers, dreamers, and best friends.',
    title: 'GRAD TRIP 2026',
    subtitle: 'No return ticket. Just one unforgettable ride.',
    infoCards: [
      { label: 'Time', value: 'Early June 2026' },
      { label: 'Location', value: 'To Be Decided' },
      { label: 'Crew', value: 'All Stars' },
    ],
    primaryCta: 'Join the Ride',
    secondaryCta: 'Enter Archive',
    heroBadge: 'late night',
    heroCaption: 'City lights streak across the glass while the van hunts for one more story before sunrise.',
    heroTags: ['dream places', 'night highway'],
    stickers: [
      ['NO RULES', 'VHS'],
      ['LAST STOP', 'ECHO'],
      ['ALL-NIGHT', 'MAGIC'],
    ],
    manifestoLabel: 'Manifesto',
    manifestoTitle: 'WE NOT TRAVEL, WE FIND OUR MAGIC!',
    manifestoItems: [
      'No strict plans',
      'No fake moments',
      'No rushing the night',
      'No ordinary memories',
    ],
    manifestoLead: 'This trip is not about checking in. It is about finding the version of us that only appears when the map gets blurry.',
    manifestoBody: 'The road becomes our diary, the night becomes our filter, and every stop turns into a scene we will replay for years.',
    crewLabel: 'Crew',
    crewTitle: 'The Team Behind the Magic',
    crewNote: 'More guests are on the way.',
    crewMood: 'Warm. Cinematic. Unforgettable.',
    crewMembers: [
      {
        badge: 'core crew',
        name: 'Trip Producer',
        description: 'Keeps the route, the playlists, and the energy aligned so the whole ride feels effortless.',
        traits: ['Mood curator', 'Route keeper', 'Late-night planner'],
      },
      {
        badge: 'core crew',
        name: 'Road Captain',
        description: 'Knows when to chase the skyline, when to slow down, and where the next perfect stop might be hiding.',
        traits: ['Wheel whisperer', 'Calm driver', 'Sunrise hunter'],
      },
      {
        badge: 'core crew',
        name: 'Memory Catcher',
        description: 'Turns random laughs, blurry windows, and tiny details into the kind of memories that never leave.',
        traits: ['Photo instinct', 'Story collector', 'Moment saver'],
      },
      {
        badge: 'coming soon',
        name: 'Special Guest',
        description: 'A seat is being saved for the next surprise star of the journey. Stay tuned.',
        traits: ['Reserved seat', 'Mystery identity', 'To be revealed'],
      },
    ],
    vehicleLabel: 'Vehicle',
    vehicleTitle: 'MOBILE HEADQUARTERS',
    vehicleBody: 'A luxury SUV and business van hybrid imagined as the moving heart of the trip, carrying music, snacks, stories, and all our chaos.',
    vehicleTags: ['camera', 'nature', 'music', 'laughter', 'snacks', 'magic'],
    vehicleBadge: 'Mobile HQ',
    vehicleHeading: 'Our rolling studio for every playlist, sunset, and midnight detour',
    vehicleFeatures: ['Amplified speaker setup', 'Window-seat dream views', 'Emergency snack archive'],
    timelineLabel: 'Destinations',
    timelineTitle: 'Stops We Want to Feel',
    timelineBody: 'This is not a strict route. It is a mood board in motion, with each stop carrying a different kind of sparkle.',
    schedule: [
      { date: '06.03', place: 'Dream Places' },
      { date: '06.05', place: 'City Glow' },
      { date: '06.07', place: 'Nature' },
      { date: '06.09', place: 'Romantic Place' },
    ],
    archiveLabel: 'Memory Archive',
    archiveTitle: 'Polaroids, playlists, receipts, and traces.',
    archiveBody: 'A collection of the little things that make a trip stay alive long after we get home.',
    archiveCards: [
      { label: 'POLAROID', title: 'Golden-hour faces', body: 'A stack of sun-warmed snapshots with half-closed eyes and wind in our hair.' },
      { label: 'PLAYLIST', title: 'Songs for the road', body: 'The soundtrack that turns tunnels, bridges, and empty streets into cinema.' },
      { label: 'POSTCARD', title: 'Words never sent', body: 'Tiny messages to future selves written from cafes, coastlines, and parking lots.' },
      { label: 'RECEIPT', title: 'Proof of small joys', body: 'Convenience-store drinks, late desserts, and every snack stop that became a memory.' },
      { label: 'HOTEL KEY', title: 'Midnight arrivals', body: 'A quiet reminder of whispered check-ins and rooms full of laughter after dark.' },
      { label: 'VOICE NOTE', title: 'Captured in real time', body: 'Messy, funny, and honest recordings we will replay when we miss this version of us.' },
    ],
    endingLabel: 'Ending',
    endingTitle: 'THANK YOU FOR STAYING WILD.',
    endingBody: 'See you somewhere beautiful on the road.',
    endingChip: 'Ride Mode Engaged',
  },
  zh: {
    switchLabel: 'EN',
    heroEyebrow: '一场属于设计生、做梦的人和好朋友们的毕业公路旅行。',
    title: '毕业旅行 2026',
    subtitle: '没有返程票，只有一段忘不掉的同行。',
    infoCards: [
      { label: '时间', value: '2026 年 6 月上旬' },
      { label: '地点', value: '待定' },
      { label: '成员', value: '全员主角' },
    ],
    primaryCta: '加入旅程',
    secondaryCta: '进入档案',
    heroBadge: '深夜出发',
    heroCaption: '车窗外的城市灯光被拉成流线，我们在天亮前继续寻找下一段故事。',
    heroTags: ['梦想目的地', '夜色公路'],
    stickers: [
      ['不设规则', 'VHS'],
      ['最后一站', '回声'],
      ['整夜出走', '魔法'],
    ],
    manifestoLabel: '旅行宣言',
    manifestoTitle: '我们不是去旅行，我们是在路上找到自己的魔法！',
    manifestoItems: [
      '不要死板计划',
      '不要假装打卡',
      '不要辜负夜晚',
      '不要普通回忆',
    ],
    manifestoLead: '这趟旅程不是为了完成签到，而是为了在模糊的地图里，遇见更闪亮的我们。',
    manifestoBody: '公路会变成日记，夜色会变成滤镜，而每一个停靠点都会成为以后反复想起的片段。',
    crewLabel: '同行阵容',
    crewTitle: '这趟旅程背后的主角们',
    crewNote: '更多嘉宾，敬请期待。',
    crewMood: '温柔。电影感。值得纪念。',
    crewMembers: [
      {
        badge: '核心成员',
        name: '行程策划',
        description: '负责路线、歌单和整体节奏，让这趟出发既轻松又充满惊喜。',
        traits: ['气氛担当', '路线管家', '深夜策划'],
      },
      {
        badge: '核心成员',
        name: '公路队长',
        description: '知道什么时候追晚霞，什么时候慢下来，也知道下一站的浪漫可能藏在哪里。',
        traits: ['驾驶稳手', '节奏掌控', '日出搜寻者'],
      },
      {
        badge: '核心成员',
        name: '回忆捕手',
        description: '把随手的笑声、模糊的车窗和细碎瞬间，收集成以后舍不得忘掉的画面。',
        traits: ['拍照直觉', '故事收藏家', '瞬间保存者'],
      },
      {
        badge: '敬请期待',
        name: '神秘嘉宾',
        description: '已经为下一位特别来宾预留好位置，身份暂时保密。',
        traits: ['专属席位', '身份神秘', '即将揭晓'],
      },
    ],
    vehicleLabel: '座驾',
    vehicleTitle: '移动总部',
    vehicleBody: '把豪华 SUV 和商务车想象成这趟旅程的移动心脏，装下音乐、零食、故事和一路上的小疯狂。',
    vehicleTags: ['相机', '自然', '音乐', '笑声', '零食', '魔法'],
    vehicleBadge: '移动总部',
    vehicleHeading: '承包每一段歌单、晚霞和午夜绕路的流动空间',
    vehicleFeatures: ['沉浸式音响', '靠窗观景位', '零食应急补给'],
    timelineLabel: '目的地',
    timelineTitle: '我们想抵达的感觉',
    timelineBody: '这不是死板行程表，而是一张会移动的情绪地图，每一站都有自己的光。',
    schedule: [
      { date: '06.03', place: '梦想目的地' },
      { date: '06.05', place: '城市夜色' },
      { date: '06.07', place: '自然' },
      { date: '06.09', place: '浪漫之地' },
    ],
    archiveLabel: '回忆档案',
    archiveTitle: '拍立得、歌单、小票和一路留下的痕迹。',
    archiveBody: '把旅途中最不起眼却最舍不得丢的细节，都认真收藏起来。',
    archiveCards: [
      { label: '拍立得', title: '傍晚的脸庞', body: '一叠带着日落余温的照片，记录风吹起头发时每个人最自然的样子。' },
      { label: '歌单', title: '公路背景乐', body: '那些让隧道、桥梁和空旷街道都像电影镜头一样的歌。' },
      { label: '明信片', title: '没寄出的句子', body: '在咖啡店、海边或者停车场写给未来自己的小留言。' },
      { label: '小票', title: '快乐凭证', body: '便利店饮料、深夜甜品和每一次临时起意的零食补给。' },
      { label: '房卡', title: '午夜入住', body: '安静的入住时刻，和房间里突然爆发的大笑一起被记住。' },
      { label: '语音备忘', title: '实时存档', body: '凌乱、好笑又真诚的录音，以后想念时可以一遍遍重听。' },
    ],
    endingLabel: '收尾',
    endingTitle: '谢谢你一直保有天真和热烈。',
    endingBody: '希望我们在下一段风景里再见。',
    endingChip: '旅途模式已开启',
  },
};

function App() {
  const [locale, setLocale] = useState('en');
  const copy = content[locale];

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
            <div className="flex items-start justify-end">
              <button
                type="button"
                onClick={() => setLocale((current) => (current === 'en' ? 'zh' : 'en'))}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs uppercase tracking-[0.35em] text-chrome/80 backdrop-blur-xl transition hover:border-neonred/40 hover:text-offwhite"
              >
                {copy.switchLabel}
              </button>
            </div>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-8">
                <div className="space-y-6">
                  <p className="max-w-xl text-sm uppercase tracking-[0.45em] text-chrome/70">{copy.heroEyebrow}</p>
                  <h1 className="text-[clamp(4rem,8vw,9rem)] leading-[0.82] tracking-[-0.08em] text-offwhite">{copy.title}</h1>
                  <p className="max-w-2xl text-2xl font-semibold leading-tight text-chrome/85 md:text-3xl">{copy.subtitle}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 sm:items-center">
                  {copy.infoCards.slice(0, 2).map((card) => (
                    <div key={card.label} className="rounded-3xl border border-chrome/20 bg-white/5 p-6 backdrop-blur-xl">
                      <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{card.label}</p>
                      <p className="mt-3 text-xl font-semibold">{card.value}</p>
                    </div>
                  ))}
                  <div className="rounded-3xl border border-chrome/20 bg-white/5 p-6 backdrop-blur-xl sm:col-span-2">
                    <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.infoCards[2].label}</p>
                    <p className="mt-3 text-xl font-semibold">{copy.infoCards[2].value}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <a href="#manifesto" className="inline-flex rounded-full border border-neonred px-8 py-4 text-sm uppercase tracking-[0.3em] text-neonred transition hover:bg-neonred/10">
                    {copy.primaryCta}
                  </a>
                  <a href="#archive" className="inline-flex rounded-full border border-chrome/30 bg-white/5 px-8 py-4 text-sm uppercase tracking-[0.3em] text-chrome transition hover:bg-white/10">
                    {copy.secondaryCta}
                  </a>
                </div>
              </div>

              <div className="relative hidden h-[420px] w-full max-w-3xl rounded-[3rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(17,32,73,0.55),rgba(0,0,0,0.55))] bg-cover bg-center p-6 shadow-[0_0_120px_rgba(0,0,0,0.35)] md:block">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center opacity-40 mix-blend-screen blur-sm" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/0" />
                <div className="absolute bottom-8 left-8 space-y-4 text-left text-sm text-chrome/80">
                  <div className="w-fit rounded-full bg-red-500/20 px-3 py-1 uppercase tracking-[0.4em]">{copy.heroBadge}</div>
                  <p className="max-w-xs leading-7">{copy.heroCaption}</p>
                </div>
                <div className="absolute right-8 top-12 grid gap-3">
                  {copy.heroTags.map((tag, index) => (
                    <span
                      key={tag}
                      className={`inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.35em] ${index === 0 ? 'border border-neonred/40 bg-black/40 text-neonred' : 'border border-white/10 bg-white/5 text-offwhite'}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-16 left-8 grid gap-4 text-xs uppercase tracking-[0.35em] text-chrome/70 md:left-16">
            {copy.stickers.map((sticker, index) => (
              <span
                key={`${sticker[0]}-${sticker[1]}`}
                className={`inline-flex w-[130px] justify-between rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-[0.68rem] opacity-90 shadow-glow ${index % 2 === 0 ? 'animate-float' : 'animate-none'}`}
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
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.manifestoLabel}</p>
                  <h2 className="max-w-4xl text-[clamp(3.4rem,7vw,6.4rem)] leading-[0.9] tracking-[-0.1em] text-offwhite">
                    {copy.manifestoTitle}
                  </h2>
                </div>
                <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-2xl">
                  {copy.manifestoItems.map((item) => (
                    <p key={item} className="text-lg text-chrome/80">
                      - {item}
                    </p>
                  ))}
                </div>
              </div>
              <div className="relative rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(17,34,73,0.5))] p-12 shadow-[0_70px_110px_-50px_rgba(0,0,0,0.75)]">
                <div className="absolute -right-12 top-12 h-32 w-32 rounded-full border border-neonred/20 bg-neonred/10 blur-2xl" />
                <div className="grid gap-5">
                  <p className="text-sm uppercase tracking-[0.45em] text-chrome/50">{copy.manifestoLabel}</p>
                  <p className="text-3xl font-semibold leading-tight text-offwhite">{copy.manifestoLead}</p>
                  <p className="text-md leading-8 text-chrome/70">{copy.manifestoBody}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.crewLabel}</p>
                <h3 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-offwhite">{copy.crewTitle}</h3>
                <p className="mt-4 max-w-xl text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.crewNote}</p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm uppercase tracking-[0.35em] text-chrome/70 backdrop-blur-xl">
                {copy.crewMood}
              </div>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
              {copy.crewMembers.map((member) => (
                <article key={member.name} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/60 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] transition hover:-translate-y-2 hover:border-neonred/50">
                  <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,29,62,0.12),transparent_35%)] opacity-0 transition group-hover:opacity-100" />
                  <span className="inline-flex rounded-full border border-neonred/30 bg-neonred/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-neonred">
                    {member.badge}
                  </span>
                  <h4 className="mt-8 text-3xl font-bold leading-tight tracking-[-0.05em] text-offwhite">{member.name}</h4>
                  <p className="mt-5 text-sm leading-7 text-chrome/70">{member.description}</p>
                  <div className="mt-8 grid gap-3 text-xs uppercase tracking-[0.35em] text-chrome/60">
                    {member.traits.map((trait) => (
                      <span key={trait}>{trait}</span>
                    ))}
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
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.vehicleLabel}</p>
                <h3 className="text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-offwhite">{copy.vehicleTitle}</h3>
                <p className="max-w-xl text-lg leading-8 text-chrome/70">{copy.vehicleBody}</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {copy.vehicleTags.map((label) => (
                    <span key={label} className="inline-flex items-center rounded-3xl border border-white/10 bg-black/40 px-5 py-4 text-sm uppercase tracking-[0.35em] text-chrome/70 shadow-glow">
                      {label}
                    </span>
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
                      <span className="inline-flex rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.35em]">
                        {copy.vehicleBadge}
                      </span>
                      <h4 className="text-4xl font-bold tracking-[-0.06em] text-offwhite">{copy.vehicleHeading}</h4>
                    </div>
                    <div className="grid gap-3 text-sm uppercase tracking-[0.35em] text-chrome/70">
                      {copy.vehicleFeatures.map((feature) => (
                        <span key={feature}>- {feature}</span>
                      ))}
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
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.timelineLabel}</p>
                <h3 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-offwhite">{copy.timelineTitle}</h3>
                <p className="mt-6 max-w-xl text-lg leading-8 text-chrome/70">{copy.timelineBody}</p>
              </div>
              <div className="rounded-[2.5rem] border border-white/10 bg-black/50 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl">
                <div className="grid gap-4">
                  {copy.schedule.map((item, index) => (
                    <div key={`${item.date}-${item.place}`} className="grid gap-2 rounded-3xl border border-white/5 bg-white/5 px-5 py-4 transition hover:border-neonred/40 hover:bg-white/10">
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
                <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.archiveLabel}</p>
                <h3 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-offwhite">{copy.archiveTitle}</h3>
              </div>
              <p className="max-w-xl text-chrome/70">{copy.archiveBody}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {copy.archiveCards.map((card) => (
                <div key={card.label} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.18)] transition hover:-translate-y-2 hover:bg-white/10">
                  <div className="absolute -right-8 top-6 h-24 w-24 rounded-full bg-neonred/10 blur-2xl opacity-70" />
                  <div className="relative space-y-4">
                    <div className="inline-flex rounded-full border border-chrome/20 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.35em] text-chrome/60">{card.label}</div>
                    <div className="h-44 rounded-3xl bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(12,19,38,0.92))] p-4 text-sm text-chrome/70">
                      <p className="mb-4 text-xs uppercase tracking-[0.35em] text-chrome/50">{card.title}</p>
                      <p className="leading-7">{card.body}</p>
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
            <p className="text-sm uppercase tracking-[0.35em] text-chrome/60">{copy.endingLabel}</p>
            <h2 className="mt-8 text-[clamp(3rem,7vw,6rem)] leading-[0.88] tracking-[-0.08em] text-offwhite">{copy.endingTitle}</h2>
            <p className="mx-auto mt-8 max-w-2xl text-xl leading-9 text-chrome/70">{copy.endingBody}</p>
            <div className="mt-14 inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm uppercase tracking-[0.35em] text-chrome/80 backdrop-blur-xl shadow-glow">
              <span>{copy.endingChip}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
