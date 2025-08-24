'use client';
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Users, Sparkles, Star, Timer, Phone, Mail, MapPin, ChevronRight, Camera, Layers, Wrench, BadgeCheck } from "lucide-react";

const nav = [
  { id: "features", label: "특징" },
  { id: "work", label: "적용 부위" },
  { id: "process", label: "시공 프로세스" },
  { id: "installers", label: "시공자 공개" },
  { id: "brands", label: "사용 브랜드" },
  { id: "trust", label: "신뢰지표" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "문의" },
];

const Stat = ({ value, label }) => (
  <div className="text-center px-4">
    <div className="text-3xl md:text-4xl font-bold tracking-tight">{value}</div>
    <div className="text-sm md:text-base text-neutral-500 mt-1">{label}</div>
  </div>
);

const Badge = ({ icon: Icon, text }) => (
  <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm bg-white/70 backdrop-blur shadow-sm">
    <Icon size={16} /> {text}
  </span>
);

const SectionTitle = ({ kicker, title, subtitle }) => (
  <div className="max-w-3xl mx-auto text-center mb-10">
    {kicker && <p className="uppercase tracking-widest text-xs text-neutral-500 mb-2">{kicker}</p>}
    <h2 className="text-2xl md:text-4xl font-bold leading-tight">{title}</h2>
    {subtitle && <p className="text-neutral-600 mt-3">{subtitle}</p>}
  </div>
);

const Card = ({ children }) => (
  <div className="rounded-2xl border shadow-sm bg-white/80 backdrop-blur hover:shadow-md transition-shadow p-6 h-full">
    {children}
  </div>
);

const Anchor = ({ id }) => <div id={id} className="pt-24 -mt-24" />;

export default function LightNanoCoatingSite() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={`min-h-screen ${dark ? "dark bg-neutral-950 text-white" : "bg-neutral-50 text-neutral-900"}`}>
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b bg-white/70 dark:bg-neutral-950/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <button onClick={() => scrollTo("top")} className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600" />
            <span className="font-semibold tracking-tight">라이트나노코팅</span>
          </button>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {nav.map((n) => (
              <button key={n.id} onClick={() => scrollTo(n.id)} className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                {n.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)} className="text-sm rounded-full border px-3 py-1 hover:bg-neutral-100 dark:hover:bg-neutral-900">
              {dark ? "라이트" : "다크"}
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-blue-600 text-white px-4 py-2 text-sm shadow hover:shadow-md"
            >
              상담 문의하기 <ChevronRight size={16} />
            </a>
            <button className="md:hidden rounded-xl border p-2" onClick={() => setOpen(!open)}>
              <Layers size={18} />
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden border-t">
            <div className="px-4 py-3 grid grid-cols-2 gap-3">
              {nav.map((n) => (
                <button key={n.id} onClick={() => { setOpen(false); scrollTo(n.id); }} className="rounded-xl border px-3 py-2 text-left hover:bg-neutral-50 dark:hover:bg-neutral-900">
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <main id="top" className="pt-28">
        <section className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_10%,rgba(59,130,246,0.18),transparent_60%)]" />
          <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge icon={ShieldCheck} text="국내 유일 재질별 맞춤 편집 시공" />
                <Badge icon={BadgeCheck} text="시공자 100% 얼굴 공개" />
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                시공의 지속성이 곧 회사의 지속성입니다.
              </h1>
              <p className="mt-4 text-neutral-600 dark:text-neutral-300 max-w-xl">
                라이트나노코팅은 부위별로 가장 적합한 글로벌 코팅제만 선별해 시공하는 국내 유일의 프리미엄 나노코팅 전문기업입니다. 외인이 섞이면 시공비를 받지 않겠습니다.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("contact");
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-5 py-3 shadow hover:shadow-md"
                >
                  지금 상담받기 <ChevronRight size={18} />
                </a>
                <button onClick={() => scrollTo("features")} className="inline-flex items-center gap-2 rounded-xl border px-5 py-3">
                  왜 우리가 다른가요?
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-6">
                <Stat value="306,091세대" label="아파트 공동구매 입찰" />
                <Stat value="3,000+건" label="네이버 리얼후기" />
                <Stat value="0원" label="외인 시공 시공비" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
              <div className="rounded-3xl overflow-hidden border shadow-lg">
                <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop" alt="Modern bathroom" className="w-full h-80 object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl border bg-white/80 backdrop-blur shadow p-4 flex items-center gap-3">
                <Sparkles className="shrink-0" />
                <div>
                  <div className="font-semibold">초소수성 · 항균 · 오염방지</div>
                  <div className="text-sm text-neutral-500">청소가 쉬워지고, 새것처럼 오래갑니다.</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <Anchor id="features" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle
            kicker="왜 라이트나노코팅인가"
            title="단일 브랜드가 아닌, 재질별 최상의 조합"
            subtitle="유리·위생도기·플라스틱·금속 — 부위마다 요구 조건이 다릅니다. 우리는 각 재질에 최적화된 글로벌 코팅제를 편집해 사용합니다."
          />
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">재질별 맞춤 편집 시공</h3>
                  <p className="text-sm text-neutral-600 mt-1">
                    호주(나노코테·국내 독점), 네덜란드(케모나·엔지니어드 스톤/세라믹 상판), 미국(나지올·플라스틱/메탈) 등 최상급 코팅제만 선별 적용. 성능 극대화로 A/S 최소화.
                  </p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-start gap-3">
                <Camera className="mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">시공자 100% 얼굴 공개</h3>
                  <p className="text-sm text-neutral-600 mt-1">공식 교육 완료·프로필 공개 시공자만 투입. 외인 섞일 경우 시공비 0원 원칙.</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-start gap-3">
                <Users className="mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">실적으로 증명된 신뢰</h3>
                  <p className="text-sm text-neutral-600 mt-1">306,091세대 공동구매 입찰, 네이버 3,000+ 리얼후기. 상보다 고객 경험으로 증명합니다.</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Work Areas */}
        <Anchor id="work" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle
            kicker="적용 부위"
            title="집 안의 물·오염·마모가 시작되는 곳부터"
            subtitle="욕실, 주방, 유리, 스테인리스, 인조대리석, 도기류까지. 자주 쓰는 곳일수록 차이가 분명합니다."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "욕실 · 위생도기", img: "https://images.unsplash.com/photo-1616596874496-c2c2b4f420ce?q=80&w=1600&auto=format&fit=crop", points: ["물때·곰팡이 억제", "미끄럼 저감", "초소수성 유지"] },
              { title: "주방 · 상판/싱크", img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop", points: ["오염 방지", "얼룩·착색 최소화", "세척 용이"] },
              { title: "유리 · 메탈", img: "https://images.unsplash.com/photo-1600585153490-76fb20a32601?q=80&w=1600&auto=format&fit=crop", points: ["지문·스크래치 저감", "광택 유지", "세정 횟수 절감"] },
            ].map((w) => (
              <Card key={w.title}>
                <div className="rounded-xl overflow-hidden mb-4">
                  <img src={w.img} alt={w.title} className="h-44 w-full object-cover" />
                </div>
                <h3 className="font-semibold">{w.title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                  {w.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <CheckCircle2 size={16} /> {p}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        {/* Process */}
        <Anchor id="process" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle kicker="프로세스" title="상담부터 A/S까지, 투명하게 관리합니다" />
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Phone, title: "01 상담", desc: "부위·재질·사용 패턴 파악 후 최적 조합 제안" },
              { icon: Wrench, title: "02 시공", desc: "검증된 시공자만 투입 — 프로필 사전 고지" },
              { icon: ShieldCheck, title: "03 검수", desc: "표면 상태·발수성·광택 등 체크리스트 확인" },
              { icon: Timer, title: "04 유지", desc: "관리 가이드 제공, A/S 최소화를 목표" },
            ].map((step) => (
              <Card key={step.title}>
                <div className="flex items-start gap-3">
                  <step.icon className="mt-1" />
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-neutral-600 mt-1">{step.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Installers */}
        <Anchor id="installers" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle kicker="시공자 공개" title="얼굴을 공개할 수 있는 사람만 현장에 섭니다" subtitle="교육 수료·프로필 등록 시공자 100%. 외인이 섞이면 시공비를 받지 않습니다." />
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="rounded-2xl overflow-hidden border bg-white">
                <img
                  className="h-44 w-full object-cover"
                  src={`https://images.unsplash.com/photo-15${60 + i}089${i}0-portrait?auto=format&fit=crop&w=800&q=60`}
                  alt={`installer-${i}`}
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop";
                  }}
                />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">시공자 {i}</div>
                      <div className="text-sm text-neutral-500">전문 교육 수료</div>
                    </div>
                    <span className="text-xs rounded-full bg-green-100 text-green-700 px-2 py-1 flex items-center gap-1">
                      <BadgeCheck size={14} /> 검증됨
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Brands */}
        <Anchor id="brands" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle
            kicker="코팅제"
            title="재질별 최적의 글로벌 브랜드만 사용"
            subtitle="호주 — 나노코테(국내 독점·상표권 보유) · 네덜란드 — 케모나(엔지니어드/세라믹 상판) · 미국 — 나지올(플라스틱/메탈)"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Nanokote", country: "호주", desc: "국내 독점 사용 · 상표권(대표 김동영) 보유 · 유리·위생도기 특화" },
              { name: "Chemona", country: "네덜란드", desc: "엔지니어드 스톤/세라믹 상판 특화" },
              { name: "Nasiol", country: "미국", desc: "플라스틱/메탈 특화" },
            ].map((b) => (
              <Card key={b.name}>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-neutral-200 to-neutral-100" />
                  <div>
                    <div className="font-semibold">
                      {b.country} · {b.name}
                    </div>
                    <div className="text-sm text-neutral-600">{b.desc}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Trust metrics */}
        <Anchor id="trust" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle kicker="신뢰 지표" title="상보다 고객의 목소리로 증명합니다" />
          <div className="rounded-3xl border bg-white/80 backdrop-blur p-8 grid md:grid-cols-3 gap-6 items-center">
            <Stat value="306,091세대" label="공동구매 입찰 참여" />
            <Stat value="3,000+건" label="네이버 리얼후기" />
            <div className="text-sm text-neutral-600 md:text-base">
              라이트나노코팅은 브랜드 대상 등 비용성 수상 대신, 실제 고객 후기와 장기 유지 품질로 신뢰를 쌓고 있습니다.
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid md:grid-cols-3 gap-6">
            {["물때가 안 끼고 청소가 너무 쉬워졌어요.", "상판 얼룩이 덜 타요. 새집 느낌 유지!", "시공자 프로필까지 확인되니 안심됐습니다."].map((t, i) => (
              <Card key={i}>
                <div className="flex items-center gap-2 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-neutral-700">{t}</p>
                <div className="mt-4 text-sm text-neutral-500">네이버 리얼후기 발췌</div>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <Anchor id="faq" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle kicker="FAQ" title="자주 묻는 질문" />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { q: "브랜드 대상 수상은 없나요?", a: "비용성 수상 대신 실제 고객 후기와 실적으로 증명합니다." },
              { q: "관리 방법은 어렵지 않나요?", a: "간단한 가이드만 지켜주시면 장기간 효과가 유지되도록 설계합니다." },
              { q: "시공자는 어떻게 검증되나요?", a: "교육 수료·프로필 공개·현장 배치 전 사전 안내로 투명하게 운영합니다." },
              { q: "A/S 정책은?", a: "재질별 최적화로 A/S 최소화를 목표로 하며, 문제 발생 시 즉시 대응합니다." },
            ].map((item) => (
              <Card key={item.q}>
                <div className="font-semibold">{item.q}</div>
                <p className="text-sm text-neutral-600 mt-2">{item.a}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact */}
        <Anchor id="contact" />
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle kicker="문의" title="상담이 필요하신가요?" subtitle="시공 대상·평수·사진(선택)을 알려주시면 빠르게 맞춤 견적을 드립니다." />
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("문의가 전송되었습니다. 빠르게 연락드리겠습니다.");
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-sm">성함</label>
                  <input required className="mt-1 w-full rounded-xl border px-3 py-2 bg-white" placeholder="홍길동" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm">연락처</label>
                    <input required className="mt-1 w-full rounded-xl border px-3 py-2 bg-white" placeholder="010-1234-5678" />
                  </div>
                  <div>
                    <label className="text-sm">지역</label>
                    <input className="mt-1 w-full rounded-xl border px-3 py-2 bg-white" placeholder="서울/경기 등" />
                  </div>
                </div>
                <div>
                  <label className="text-sm">시공 대상/평수</label>
                  <input className="mt-1 w-full rounded-xl border px-3 py-2 bg-white" placeholder="예: 욕실 2, 주방 상판 1 / 34평" />
                </div>
                <div>
                  <label className="text-sm">메모</label>
                  <textarea className="mt-1 w-full rounded-xl border px-3 py-2 bg-white h-28" placeholder="원하시는 일정, 요청사항 등을 적어주세요." />
                </div>
                <button className="w-full rounded-xl bg-blue-600 text-white py-3 shadow hover:shadow-md">문의 보내기</button>
                <p className="text-xs text-neutral-500">※ 테스트 폼입니다. 실제 연동은 개발 시 적용합니다.</p>
              </form>
            </Card>
            <Card>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone />
                  <div>
                    <div className="font-semibold">대표번호</div>
                    <div className="text-neutral-600">000-0000-0000</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail />
                  <div>
                    <div className="font-semibold">이메일</div>
                    <div className="text-neutral-600">hello@lightnano.co.kr</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin />
                  <div>
                    <div className="font-semibold">주소</div>
                    <div className="text-neutral-600">서울시 ○○구 ○○로 00</div>
                  </div>
                </div>
                <div className="rounded-xl bg-neutral-100 dark:bg-neutral-900 p-4">
                  <div className="font-semibold mb-2">브랜드 철학</div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    원가 절감보다 장기적인 품질과 신뢰를 우선합니다. 시공의 지속성이 곧 회사의 지속성입니다.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-3 gap-6 items-center">
          <div className="text-sm text-neutral-500">© {new Date().getFullYear()} 라이트나노코팅. All rights reserved.</div>
          <div className="flex justify-center gap-4 text-sm">
            <button onClick={() => scrollTo("features")} className="hover:underline">
              특징
            </button>
            <button onClick={() => scrollTo("process")} className="hover:underline">
              프로세스
            </button>
            <button onClick={() => scrollTo("contact")} className="hover:underline">
              문의
            </button>
          </div>
          <div className="text-right">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("top");
              }}
              className="text-sm rounded-full border px-3 py-1"
            >
              맨 위로
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
