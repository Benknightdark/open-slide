import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import { useId } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#FFFEFC', text: '#191919', accent: '#E8553B' },
  fonts: {
    display: '"Inter", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    body: '"Inter", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
  },
  typeScale: { hero: 132, body: 30 },
  radius: 24,
};

const SLIDE_ID = '2026-work-achievements';
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=Newsreader:ital,opsz,wght@1,6..72,400&family=Noto+Sans+TC:wght@400;500;700&display=swap';
const FONT_LINK_ID = `osd-webfont-${SLIDE_ID}`;
const STYLE_ID = `osd-styles-${SLIDE_ID}`;
const KEYFRAMES = `
@keyframes fw-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
@keyframes fw-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes fw-rise { from { transform: scaleY(0) } to { transform: scaleY(1) } }
@keyframes fw-grow { from { transform: scaleX(0) } to { transform: scaleX(1) } }
`;

if (typeof document !== 'undefined') {
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== FONT_HREF) link.href = FONT_HREF;

  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== KEYFRAMES) style.textContent = KEYFRAMES;
}

const INK = 'var(--osd-text)';
const RED = 'var(--osd-accent)';
const INK_HEX = '#191919';
const RED_HEX = '#E8553B';
const BODY = '#5F5E5B';
const SOFT = '#9B9A97';
const RULE = 'rgba(25,25,25,0.12)';
const TRACK = 'rgba(25,25,25,0.09)';

const YELLOW = '#F8DA7E';
const BLUE = '#8DBDEB';
const PINK = '#F6C3CF';
const GREEN = '#A6D4B2';
const HIGHLIGHT = '#FCE38A';

const TINT_YELLOW = '#FBF3DB';
const TINT_BLUE = '#E7F3F8';
const TINT_PINK = '#FAF1F5';
const TINT_GREEN = '#EDF3EC';

const OK = '#448361';
const NOTE = '#3E7FCF';

const X0 = 120;
const W = 1680;

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';

export const transition: SlideTransition = {
  duration: 240,
  exit: {
    duration: 240,
    easing: EASE_IN,
    keyframes: [{ opacity: 1 }, { opacity: 1 }],
  },
  enter: {
    duration: 240,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(5px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const abs = (left: number, top: number, width?: number, height?: number): CSSProperties => ({
  position: 'absolute',
  left,
  top,
  width,
  height,
});

const row: CSSProperties = { display: 'flex', alignItems: 'center' };

const root: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  background: 'var(--osd-bg)',
  color: INK,
  fontFamily: 'var(--osd-font-body)',
  fontVariantNumeric: 'tabular-nums',
  WebkitFontSmoothing: 'antialiased',
};

const headline = (size: number): CSSProperties => ({
  margin: 0,
  fontFamily: 'var(--osd-font-display)',
  fontSize: size,
  fontWeight: 780,
  lineHeight: size >= 100 ? 1.12 : 1.16,
  letterSpacing: size >= 100 ? '-0.025em' : '-0.02em',
  color: INK,
});

const Mark = ({ size = 24 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    width={size * 0.8}
    height={size}
    viewBox="0 0 20 25"
    style={{ display: 'block' }}
  >
    <path
      d="M10 24C8.5 20 1.5 15 1.5 9.5a8.5 8.5 0 0 1 17 0C18.5 15 11.5 20 10 24Z"
      fill={INK_HEX}
    />
    <circle cx="10" cy="9.5" r="3.4" fill="#FFFEFC" />
  </svg>
);

const Footer = ({
  brand = '2026 年度工作成果',
  label = 'AI 分析平台 × 新管理平台 × 健康行動GO',
}: {
  brand?: string;
  label?: string;
}) => {
  const { current, total } = useSlidePageNumber();
  const pad2 = (n: number) => String(n).padStart(2, '0');
  return (
    <div
      style={{
        position: 'absolute',
        left: X0,
        right: X0,
        top: 1000,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontFamily: 'var(--osd-font-body)',
        fontSize: 21,
        color: SOFT,
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Mark size={24} />
        <span style={{ color: INK, fontWeight: 700, letterSpacing: '-0.015em' }}>{brand}</span>
        <span style={{ marginLeft: 8 }}>{label}</span>
      </span>
      <span>
        {pad2(current)} / {pad2(total)}
      </span>
    </div>
  );
};

const Frame = ({ children }: { children: ReactNode }) => (
  <div style={root}>
    {children}
    <Footer />
  </div>
);

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      ...abs(X0, 116),
      fontFamily: 'var(--osd-font-body)',
      fontSize: 26,
      fontWeight: 650,
      letterSpacing: '-0.01em',
      color: RED,
    }}
  >
    {children}
  </div>
);

const Highlight = ({ children, color = HIGHLIGHT }: { children: ReactNode; color?: string }) => (
  <span
    style={{
      background: color,
      borderRadius: '6px 12px 8px 14px',
      padding: '2px 8px',
      margin: '0 2px',
      color: INK_HEX,
      WebkitBoxDecorationBreak: 'clone',
      boxDecorationBreak: 'clone',
    }}
  >
    {children}
  </span>
);

const TintCard = ({
  tint = TINT_BLUE,
  style,
  children,
}: {
  tint?: string;
  style?: CSSProperties;
  children: ReactNode;
}) => (
  <div
    style={{
      position: 'relative',
      boxSizing: 'border-box',
      borderRadius: 'var(--osd-radius)',
      background: tint,
      padding: '32px 40px',
      ...style,
    }}
  >
    {children}
  </div>
);

const Ink = ({
  width,
  height,
  viewBox,
  style,
  wobble = 2.2,
  children,
}: {
  width: number;
  height: number;
  viewBox?: string;
  style?: CSSProperties;
  wobble?: number;
  children: ReactNode;
}) => {
  const id = `fw${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={viewBox ?? `0 0 ${width} ${height}`}
      fill="none"
      stroke={INK_HEX}
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', overflow: 'visible', ...style }}
    >
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={4} />
          <feDisplacementMap in="SourceGraphic" scale={wobble} />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  );
};

const Stroke = ({
  d,
  live,
  delay = 0.3,
  dur = 0.7,
  color = INK_HEX,
  width = 3.2,
  fill = 'none',
}: {
  d: string;
  live: boolean;
  delay?: number;
  dur?: number;
  color?: string;
  width?: number;
  fill?: string;
}) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray={1}
    stroke={color}
    strokeWidth={width}
    fill={fill}
    style={{
      animation: live ? `fw-draw ${dur}s ${EASE_OUT} ${delay}s both` : undefined,
    }}
  />
);

const loopPath = (w: number, h: number) => {
  const p = (x: number, y: number) => `${((x * w) / 100).toFixed(1)} ${((y * h) / 100).toFixed(1)}`;
  return [
    `M${p(30, 8)}`,
    `C${p(55, 2)} ${p(90, 8)} ${p(96, 40)}`,
    `C${p(100, 70)} ${p(72, 94)} ${p(42, 93)}`,
    `C${p(14, 92)} ${p(2, 74)} ${p(4, 50)}`,
    `C${p(6, 26)} ${p(26, 10)} ${p(56, 5)}`,
  ].join('');
};

const CircleDoodle = ({
  x,
  y,
  w,
  h,
  live,
  color = RED_HEX,
  delay = 0.4,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  live: boolean;
  color?: string;
  delay?: number;
}) => (
  <Ink width={w} height={h} wobble={1.6} style={abs(x, y)}>
    <Stroke d={loopPath(w, h)} color={color} width={3.6} live={live} delay={delay} dur={0.8} />
  </Ink>
);

const Sparkle = ({
  x,
  y,
  s = 1,
  fill = YELLOW,
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -20Q3 -3 20 0Q3 3 0 20Q-3 3 -20 0Q-3 -3 0 -20Z"
    fill={fill}
    strokeWidth={3 / s}
  />
);

const CheckBullet = ({ color = OK }: { color?: string }) => (
  <Ink width={28} height={28} wobble={1.4} style={{ flexShrink: 0, marginTop: 6 }}>
    <path d="M5 15L11 21L23 6" stroke={color} strokeWidth={3.4} />
  </Ink>
);

const TagPill = ({
  label,
  bg = '#FFFFFF',
  fg = INK_HEX,
}: {
  label: string;
  bg?: string;
  fg?: string;
}) => (
  <span
    style={{
      display: 'inline-block',
      padding: '8px 18px',
      borderRadius: 999,
      background: bg,
      color: fg,
      fontSize: 22,
      fontWeight: 650,
      letterSpacing: '-0.01em',
    }}
  >
    {label}
  </span>
);

const CoverArt = ({ live }: { live: boolean }) => (
  <Ink width={740} height={680} style={abs(1050, 170)}>
    <circle cx="380" cy="340" r="245" fill={TINT_BLUE} stroke="none" />
    <circle cx="560" cy="180" r="95" fill={TINT_YELLOW} stroke="none" />
    <circle cx="195" cy="510" r="105" fill={TINT_GREEN} stroke="none" />

    <rect x="170" y="135" width="330" height="410" rx="22" fill="#FFFFFF" />
    <rect x="206" y="180" width="130" height="22" rx="8" fill={YELLOW} strokeWidth={2.4} />
    <path d="M206 242H460M206 286H420M206 330H390" strokeWidth={3} />
    <rect x="206" y="376" width="254" height="120" rx="14" fill={TINT_BLUE} strokeWidth={2.6} />
    <Stroke
      d="M230 460L285 434L340 444L410 398L438 408"
      color={RED_HEX}
      width={4}
      live={live}
      delay={0.45}
      dur={0.8}
    />

    <rect x="440" y="96" width="190" height="134" rx="20" fill={TINT_PINK} />
    <circle cx="535" cy="163" r="34" fill="#FFFFFF" />
    <Sparkle x={535} y={163} s={0.9} fill={YELLOW} />

    <rect x="468" y="344" width="176" height="260" rx="26" fill="#FFFFFF" />
    <rect x="492" y="380" width="128" height="162" rx="12" fill={TINT_GREEN} strokeWidth={2.4} />
    <path d="M526 456L548 478L592 428" stroke={OK} strokeWidth={4} />
    <circle cx="556" cy="574" r="10" fill={SOFT} stroke="none" />

    <Stroke
      d="M440 163C395 163 390 198 370 218"
      color={INK_HEX}
      width={2.8}
      live={live}
      delay={0.6}
    />
    <Stroke
      d="M460 440C485 440 495 455 500 468"
      color={INK_HEX}
      width={2.8}
      live={live}
      delay={0.75}
    />

    <Sparkle x={135} y={210} s={1.1} fill={YELLOW} />
    <Sparkle x={655} y={290} s={0.85} fill={PINK} />
    <Sparkle x={150} y={565} s={0.75} fill={GREEN} />
  </Ink>
);

const Cover: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <div style={{ ...abs(X0, 100), ...row, gap: 14 }}>
        <Mark size={30} />
        <span style={{ fontSize: 28, fontWeight: 720, letterSpacing: '-0.02em' }}>
          年度產品與技術交付回顧
        </span>
      </div>
      <div style={abs(X0, 224, 900)}>
        <h1 style={{ ...headline(132), fontSize: 'var(--osd-size-hero)' }}>
          2026
          <br />
          年度工作成果
        </h1>
      </div>
      <p
        style={{
          ...abs(X0, 560, 820),
          margin: 0,
          fontSize: 34,
          lineHeight: 1.55,
          color: BODY,
        }}
      >
        從上半年管理平台 AI 分析底座建置，到下半年新管理平台、
        <Highlight>UPLAIAPI 與健康行動GO</Highlight> 的規模化交付。
      </p>
      <div style={{ ...abs(X0, 770, 820), display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontSize: 24, color: SOFT }}>
          上半年：AI 分析六大管理模組 × 放行報告即時分析 API
        </div>
        <div style={{ fontSize: 24, color: SOFT }}>
          下半年：新管理平台 × AI 進階優化 × UPLAIAPI 客製排程 × 健康行動GO
        </div>
      </div>
      <CoverArt live={live} />
    </Frame>
  );
};

const MetricSummaryCard = ({
  x,
  value,
  title,
  sub,
}: {
  x: number;
  value: string;
  title: string;
  sub: string;
}) => (
  <div style={{ ...abs(x, 286, 396), borderTop: `2px solid ${INK_HEX}`, paddingTop: 22 }}>
    <div style={{ ...headline(96), letterSpacing: '-0.04em' }}>{value}</div>
    <div style={{ marginTop: 14, fontSize: 28, fontWeight: 700, color: INK }}>{title}</div>
    <div style={{ marginTop: 8, fontSize: 23, lineHeight: 1.45, color: BODY }}>{sub}</div>
  </div>
);

const HalfYearItem = ({ text }: { text: string }) => (
  <div style={{ ...row, alignItems: 'flex-start', gap: 14, fontSize: 28, lineHeight: 1.45 }}>
    <CheckBullet />
    <span style={{ color: INK }}>{text}</span>
  </div>
);

const AnnualOverview: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>年度總覽 · 2026</Eyebrow>
      <h2 style={{ ...abs(X0, 162, W), ...headline(76) }}>
        上半年打底 AI 核心，下半年全面擴展平台與體驗
      </h2>

      <MetricSummaryCard
        x={120}
        value="06"
        title="AI 管理核心模組"
        sub="模型、代理人、指令、報告、排程與成本"
      />
      <MetricSummaryCard
        x={548}
        value="07"
        title="新管理平台功能"
        sub="橫跨系統、文件推播、預約與檢驗設定"
      />
      <MetricSummaryCard
        x={976}
        value="04"
        title="AI 分析進階優化"
        sub="正測隔離、Excel 匯出、Tab UI 與雙指令比較"
      />
      <MetricSummaryCard
        x={1404}
        value="04"
        title="健康行動GO 項目"
        sub="Lite App、商城切換、歸因與採檢預約"
      />

      <CircleDoodle x={98} y={292} w={210} h={124} live={live} delay={0.35} />

      <TintCard tint={TINT_BLUE} style={abs(X0, 560, 816, 360)}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 22 }}>
          <TagPill label="H1 · 上半年" bg="#FFFFFF" />
          <span style={{ fontSize: 24, fontWeight: 650, color: NOTE }}>核心能力建置</span>
        </div>
        <h3 style={{ margin: '0 0 22px', fontSize: 38, fontWeight: 760, color: INK }}>
          管理平台 AI 分析功能與即時串接
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <HalfYearItem text="建置 AI 模型、代理人、指令、報告、排程與成本 6 大管理功能" />
          <HalfYearItem text="串接 SQL Procedure 與 API，醫生開啟放行報告立即觸發分析" />
        </div>
      </TintCard>

      <TintCard tint={TINT_GREEN} style={abs(984, 560, 816, 360)}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 22 }}>
          <TagPill label="H2 · 下半年" bg="#FFFFFF" />
          <span style={{ fontSize: 24, fontWeight: 650, color: OK }}>規模化與體驗升級</span>
        </div>
        <h3 style={{ margin: '0 0 22px', fontSize: 38, fontWeight: 760, color: INK }}>
          新平台建設、AI 進階優化與行動服務
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <HalfYearItem text="新管理平台 4 大模組上線，優化 AI 正測隔離、匯出與 Tab/比較體驗" />
          <HalfYearItem text="推出 UPLAIAPI 客製化背景排程，並完成健康行動GO 4 項重點功能" />
        </div>
      </TintCard>
    </Frame>
  );
};

const H1DividerArt = ({ live }: { live: boolean }) => (
  <Ink width={660} height={600} style={abs(1120, 220)}>
    <circle cx="340" cy="310" r="230" fill={TINT_YELLOW} stroke="none" />
    <circle cx="510" cy="145" r="78" fill={TINT_BLUE} stroke="none" />
    <rect x="130" y="150" width="240" height="170" rx="18" fill="#FFFFFF" />
    <path d="M130 206H370M210 150V320" strokeWidth={2.6} />
    <rect x="150" y="168" width="44" height="20" rx="6" fill={BLUE} strokeWidth={2} />
    <rect x="234" y="232" width="110" height="16" rx="6" fill={TINT_BLUE} strokeWidth={2} />
    <rect x="234" y="268" width="90" height="16" rx="6" fill={TINT_GREEN} strokeWidth={2} />

    <rect x="310" y="330" width="260" height="190" rx="20" fill="#FFFFFF" />
    <rect x="342" y="366" width="120" height="24" rx="8" fill={YELLOW} strokeWidth={2.2} />
    <path d="M342 424H532M342 464H490" strokeWidth={3} />
    <Stroke
      d="M280 320C280 390 290 420 310 420"
      color={RED_HEX}
      width={3.8}
      live={live}
      delay={0.4}
    />
    <Sparkle x={520} y={138} s={1.0} fill={YELLOW} />
    <Sparkle x={125} y={420} s={0.85} fill={GREEN} />
  </Ink>
);

const H1Divider: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>Part 01 · 上半年工作成果</Eyebrow>
      <div style={abs(X0, 240, 920)}>
        <h2 style={headline(112)}>
          打造 AI 檢驗
          <br />
          分析核心底座
        </h2>
      </div>
      <p
        style={{
          ...abs(X0, 540, 820),
          margin: 0,
          fontSize: 34,
          lineHeight: 1.55,
          color: BODY,
        }}
      >
        串接同仁設計的 AI 分析資料表與 SQL Procedure，從管理端建置完整的
        <Highlight>參數、提示詞與報告維運體系</Highlight>，並打通放行報告即時 AI 解讀。
      </p>
      <div style={{ ...abs(X0, 770), ...row, gap: 20 }}>
        <TagPill label="01 · 管理平台 6 大 AI 功能" bg={TINT_BLUE} />
        <TagPill label="02 · 放行報告即時分析 API" bg={TINT_GREEN} />
      </div>
      <H1DividerArt live={live} />
    </Frame>
  );
};

const PipelineStageCard = ({
  tint,
  stepLabel,
  title,
  desc,
  detail,
}: {
  tint: string;
  stepLabel: string;
  title: string;
  desc: string;
  detail: string;
}) => (
  <TintCard
    tint={tint}
    style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '38px 40px',
    }}
  >
    <div>
      <TagPill label={stepLabel} bg="#FFFFFF" />
      <h3 style={{ margin: '26px 0 18px', fontSize: 40, fontWeight: 780, lineHeight: 1.2 }}>
        {title}
      </h3>
      <p style={{ margin: 0, fontSize: 28, lineHeight: 1.55, color: BODY }}>{desc}</p>
    </div>
    <div
      style={{
        marginTop: 28,
        paddingTop: 22,
        borderTop: `1.5px solid ${RULE}`,
        fontSize: 25,
        fontWeight: 650,
        lineHeight: 1.45,
        color: INK,
      }}
    >
      {detail}
    </div>
  </TintCard>
);

const H1AiLoop: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>上半年 · 管理平台 AI 分析功能 (1)</Eyebrow>
      <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
        從模型參數、提示詞設計到臨床解讀的閉環
      </h2>
      <p style={{ ...abs(X0, 266, 1460), margin: 0, fontSize: 30, lineHeight: 1.45, color: BODY }}>
        運用同仁設計的 AI 分析相關資料表，提供使用者一站式完成設定、測試調校與日常維運
      </p>

      <div
        style={{
          ...abs(X0, 356, W, 536),
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 64,
        }}
      >
        <Steps>
          <Step>
            <PipelineStageCard
              tint={TINT_YELLOW}
              stepLabel="STEP 01 · 資料與模型底座"
              title="接軌 Azure 最新參數"
              desc="串接 AI 分析資料表，透過「AI 模型管理」集中管理 Azure 最新模型參數與組態。"
              detail="包含模組：AI 模型管理"
            />
          </Step>
          <Step>
            <PipelineStageCard
              tint={TINT_BLUE}
              stepLabel="STEP 02 · 提示詞設計與測試"
              title="共用代理驅動特定指令"
              desc="設計共用提示詞讓各 AI 指令套用，並允許使用者測試產出結果，持續優化與微調提示詞。"
              detail="包含模組：AI 代理人管理 × AI 指令管理"
            />
          </Step>
          <Step>
            <PipelineStageCard
              tint={TINT_GREEN}
              stepLabel="STEP 03 · 臨床協助與維運"
              title="報告解讀與排程成本追蹤"
              desc="協助醫生解讀檢驗報告，同時透過管理介面查看報告、重啟失敗排程並統計各院所運算成本。"
              detail="包含模組：報告 × 排程 × 成本管理"
            />
          </Step>
        </Steps>
      </div>

      <Ink width={44} height={36} style={abs(648, 606)}>
        <Stroke d="M4 18H38M26 7L38 18L26 29" color={RED_HEX} width={3.6} live={live} delay={0.5} />
      </Ink>
      <Ink width={44} height={36} style={abs(1228, 606)}>
        <Stroke
          d="M4 18H38M26 7L38 18L26 29"
          color={RED_HEX}
          width={3.6}
          live={live}
          delay={0.75}
        />
      </Ink>
    </Frame>
  );
};

const ModuleIcon = ({
  kind,
}: {
  kind: 'model' | 'agent' | 'prompt' | 'report' | 'retry' | 'cost';
}) => (
  <Ink width={44} height={44} wobble={1.6}>
    {kind === 'model' ? (
      <>
        <rect x="8" y="8" width="28" height="28" rx="6" fill="#FFFFFF" />
        <path d="M16 17H28M16 25H24" strokeWidth={2.8} />
      </>
    ) : null}
    {kind === 'agent' ? (
      <>
        <circle cx="22" cy="16" r="8" fill="#FFFFFF" />
        <path d="M10 35C10 29 15 26 22 26C29 26 34 29 34 35" fill="#FFFFFF" />
      </>
    ) : null}
    {kind === 'prompt' ? (
      <>
        <rect x="7" y="10" width="30" height="24" rx="6" fill="#FFFFFF" />
        <path d="M14 19L19 23L14 27M23 27H30" strokeWidth={2.8} />
      </>
    ) : null}
    {kind === 'report' ? (
      <>
        <rect x="9" y="6" width="26" height="32" rx="5" fill="#FFFFFF" />
        <path d="M15 16H29M15 23H29M15 30H23" strokeWidth={2.6} />
      </>
    ) : null}
    {kind === 'retry' ? (
      <>
        <path d="M33 17A12 12 0 1 0 34 25" strokeWidth={3.2} />
        <path d="M26 17H34V9" strokeWidth={3.2} />
      </>
    ) : null}
    {kind === 'cost' ? (
      <>
        <circle cx="22" cy="22" r="14" fill="#FFFFFF" />
        <path
          d={
            'M22 13V31M17 18C17 16 19 15 22 15C25 15 27 16 27 18' +
            'C27 21 17 21 17 25C17 27 19 28 22 28C25 28 27 27 27 25'
          }
          strokeWidth={2.4}
        />
      </>
    ) : null}
  </Ink>
);

const AiModuleCard = ({
  x,
  y,
  num,
  title,
  desc,
  tint,
  icon,
}: {
  x: number;
  y: number;
  num: string;
  title: string;
  desc: string;
  tint: string;
  icon: 'model' | 'agent' | 'prompt' | 'report' | 'retry' | 'cost';
}) => (
  <TintCard tint={tint} style={{ ...abs(x, y, 536, 304), padding: '30px 36px' }}>
    <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
      <span
        style={{
          fontSize: 22,
          fontWeight: 750,
          color: RED_HEX,
          background: '#FFFFFF',
          padding: '6px 14px',
          borderRadius: 999,
        }}
      >
        {num}
      </span>
      <ModuleIcon kind={icon} />
    </div>
    <h3 style={{ margin: '0 0 12px', fontSize: 36, fontWeight: 760, color: INK }}>{title}</h3>
    <p style={{ margin: 0, fontSize: 28, lineHeight: 1.45, color: BODY }}>{desc}</p>
  </TintCard>
);

const H1AiModules: Page = () => (
  <Frame>
    <Eyebrow>上半年 · 管理平台 AI 六大新功能</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
      完整涵蓋模型、提示詞、維運與成本追蹤
    </h2>

    <AiModuleCard
      x={120}
      y={288}
      num="01"
      title="AI 模型管理"
      desc="管理 Azure 最新的模型參數，確保檢驗分析維持最佳模型配置。"
      tint={TINT_BLUE}
      icon="model"
    />
    <AiModuleCard
      x={692}
      y={288}
      num="02"
      title="AI 代理人管理"
      desc="設計共用提示詞，讓不同的 AI 指令可以統一套用與複用。"
      tint={TINT_YELLOW}
      icon="agent"
    />
    <AiModuleCard
      x={1264}
      y={288}
      num="03"
      title="AI 指令管理"
      desc="設計執行特定工作（如檢驗報告解讀）的提示詞並測試微調。"
      tint={TINT_GREEN}
      icon="prompt"
    />

    <AiModuleCard
      x={120}
      y={620}
      num="04"
      title="AI 報告管理"
      desc="提供使用者集中查看與檢閱 AI 分析報告產出的資料內容。"
      tint={TINT_PINK}
      icon="report"
    />
    <AiModuleCard
      x={692}
      y={620}
      num="05"
      title="AI 排程管理"
      desc="協助追蹤與重啟執行失敗的 AI 分析排程，降低人工介入成本。"
      tint={TINT_BLUE}
      icon="retry"
    />
    <AiModuleCard
      x={1264}
      y={620}
      num="06"
      title="AI 成本管理"
      desc="統計並追蹤各院所目前所花費的 AI 運算成本，掌控資源消耗。"
      tint={TINT_YELLOW}
      icon="cost"
    />
  </Frame>
);

const FlowStepRow = ({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 24,
      padding: '18px 0',
      borderTop: `1.5px solid ${RULE}`,
    }}
  >
    <div
      style={{
        width: 50,
        height: 50,
        borderRadius: 14,
        background: TINT_YELLOW,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
        fontWeight: 780,
        color: INK,
        flexShrink: 0,
      }}
    >
      {num}
    </div>
    <div>
      <div style={{ fontSize: 28, fontWeight: 750, color: INK, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 25, lineHeight: 1.45, color: BODY }}>{desc}</div>
    </div>
  </div>
);

const TrendBar = ({
  x,
  height,
  label,
  fill,
  live,
  delay,
}: {
  x: number;
  height: number;
  label: string;
  fill: string;
  live: boolean;
  delay: number;
}) => (
  <div style={{ ...abs(x, 380 - height, 72, height + 40), textAlign: 'center' }}>
    <div
      style={{
        width: 72,
        height,
        borderRadius: '14px 14px 6px 6px',
        background: fill,
        border: `2.5px solid ${INK_HEX}`,
        transformOrigin: 'bottom center',
        animation: live ? `fw-rise 0.65s ${EASE_OUT} ${delay}s both` : undefined,
      }}
    />
    <div style={{ marginTop: 10, fontSize: 20, fontWeight: 650, color: BODY }}>{label}</div>
  </div>
);

const H1ReleaseApi: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>上半年 · 管理平台 AI 分析功能 (2)</Eyebrow>
      <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
        放行報告即時串接：開啟即回傳 AI 解讀
      </h2>

      <div style={abs(X0, 294, 880)}>
        <Steps>
          <Step>
            <FlowStepRow
              num="01"
              title="資料與 SQL Procedure 對接"
              desc="透過同仁設計的 AI 分析相關 SQL Procedure，穩定擷取檢驗結構化資料。"
            />
          </Step>
          <Step>
            <FlowStepRow
              num="02"
              title="開發 AI 分析專用 API"
              desc="建置高效能分析 API 服務，串接管理平台「放行報告管理」功能。"
            />
          </Step>
          <Step>
            <FlowStepRow
              num="03"
              title="開啟報告立即呼叫分析"
              desc="醫生開啟報告後系統立即呼叫 API 執行分析，即時回傳 AI 解讀結果。"
            />
          </Step>
          <Step>
            <FlowStepRow
              num="04"
              title="掌握病患歷年數據變化"
              desc="綜合比對病患歷年檢驗項目數據走勢，輔助醫生快速判讀臨床異常。"
            />
          </Step>
        </Steps>
      </div>

      <TintCard tint={TINT_BLUE} style={abs(1060, 294, 740, 626)}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 16 }}>
          <TagPill label="臨床即時情境示意" bg="#FFFFFF" />
          <span style={{ fontSize: 22, fontWeight: 650, color: NOTE }}>歷年檢驗數據變化</span>
        </div>
        <div style={{ position: 'relative', height: 420 }}>
          <div style={{ ...abs(20, 380, 620, 3), background: TRACK }} />
          <TrendBar x={64} height={130} label="2023" fill="#FFFFFF" live={live} delay={0.3} />
          <TrendBar x={198} height={175} label="2024" fill="#FFFFFF" live={live} delay={0.42} />
          <TrendBar x={332} height={225} label="2025" fill={YELLOW} live={live} delay={0.54} />
          <TrendBar x={466} height={280} label="2026" fill={PINK} live={live} delay={0.66} />
          <Ink width={620} height={360} style={abs(20, 20)}>
            <Stroke
              d="M80 230C180 205 270 165 368 125S470 72 520 55"
              color={RED_HEX}
              width={4.2}
              live={live}
              delay={0.75}
              dur={0.8}
            />
            <Sparkle x={535} y={48} s={0.95} fill={YELLOW} />
          </Ink>
        </div>
        <div style={{ marginTop: 18, fontSize: 26, lineHeight: 1.45, color: INK }}>
          開啟報告後自動整合歷年檢驗變化，
          <Highlight>縮短醫生跨年度查閱數據的時間</Highlight>。
        </div>
      </TintCard>
    </Frame>
  );
};

const H2DividerArt = ({ live }: { live: boolean }) => (
  <Ink width={660} height={600} style={abs(1120, 220)}>
    <circle cx="330" cy="310" r="235" fill={TINT_GREEN} stroke="none" />
    <rect x="118" y="130" width="200" height="160" rx="20" fill="#FFFFFF" />
    <rect x="348" y="130" width="200" height="160" rx="20" fill={TINT_BLUE} />
    <rect x="118" y="320" width="200" height="160" rx="20" fill={TINT_YELLOW} />
    <rect x="348" y="320" width="200" height="160" rx="20" fill={TINT_PINK} />
    <path d="M158 190H278M158 228H248" strokeWidth={3} />
    <path d="M388 190H508M388 228H478" strokeWidth={3} />
    <path d="M158 380H278M158 418H248" strokeWidth={3} />
    <path d="M388 380H508M388 418H478" strokeWidth={3} />
    <Stroke
      d="M318 210H348M218 290V320M448 290V320M318 400H348"
      color={RED_HEX}
      width={3.6}
      live={live}
      delay={0.4}
    />
    <Sparkle x={560} y={116} s={1.0} fill={YELLOW} />
    <Sparkle x={102} y={495} s={0.8} fill={BLUE} />
  </Ink>
);

const H2Divider: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>Part 02 · 下半年工作成果</Eyebrow>
      <div style={abs(X0, 240, 920)}>
        <h2 style={headline(112)}>
          平台擴展與
          <br />
          臨床體驗升級
        </h2>
      </div>
      <p
        style={{
          ...abs(X0, 540, 820),
          margin: 0,
          fontSize: 34,
          lineHeight: 1.55,
          color: BODY,
        }}
      >
        下半年同步推進 <Highlight>四大產品主軸</Highlight>
        ：建置新管理平台、深化 AI 穩定度與介面體驗、擴充 UPLAIAPI 客製排程，並推動健康行動GO 功能落地。
      </p>
      <div style={{ ...abs(X0, 770), ...row, gap: 16 }}>
        <TagPill label="新管理平台" bg={TINT_BLUE} />
        <TagPill label="AI 優化升級" bg={TINT_YELLOW} />
        <TagPill label="UPLAIAPI" bg={TINT_PINK} />
        <TagPill label="健康行動GO" bg={TINT_GREEN} />
      </div>
      <H2DividerArt live={live} />
    </Frame>
  );
};

const PlatformSubItem = ({ title, desc }: { title: string; desc: string }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 16,
      padding: '16px 20px',
      borderRadius: 16,
      background: '#FFFFFF',
    }}
  >
    <CheckBullet />
    <div>
      <div style={{ fontSize: 28, fontWeight: 740, color: INK }}>{title}</div>
      <div style={{ marginTop: 4, fontSize: 23, lineHeight: 1.4, color: BODY }}>{desc}</div>
    </div>
  </div>
);

const PlatformRightCard = ({
  top,
  tint,
  moduleName,
  featureName,
  desc,
}: {
  top: number;
  tint: string;
  moduleName: string;
  featureName: string;
  desc: string;
}) => (
  <TintCard tint={tint} style={{ ...abs(940, top, 860, 194), padding: '26px 36px' }}>
    <div style={{ ...row, justifyContent: 'space-between', marginBottom: 10 }}>
      <TagPill label={moduleName} bg="#FFFFFF" />
      <span style={{ fontSize: 22, fontWeight: 650, color: BODY }}>新管理平台模組</span>
    </div>
    <div style={{ fontSize: 34, fontWeight: 760, color: INK, marginBottom: 6 }}>{featureName}</div>
    <div style={{ fontSize: 25, lineHeight: 1.4, color: BODY }}>{desc}</div>
  </TintCard>
);

const H2NewPlatform: Page = () => (
  <Frame>
    <Eyebrow>下半年 · 新管理平台功能開發</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
      四大業務模組建構新版營運管理後台
    </h2>

    <TintCard tint={TINT_BLUE} style={{ ...abs(X0, 288, 780, 632), padding: '32px 36px' }}>
      <div style={{ ...row, justifyContent: 'space-between', marginBottom: 16 }}>
        <TagPill label="系統管理" bg="#FFFFFF" />
        <span style={{ fontSize: 22, fontWeight: 650, color: NOTE }}>4 項核心功能</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        <PlatformSubItem
          title="功能選單管理功能"
          desc="維護新管理平台導覽選單結構與項目顯示階層"
        />
        <PlatformSubItem
          title="首頁列表設定功能"
          desc="設定首頁列表內容區塊、顯示狀態與排序配置"
        />
        <PlatformSubItem
          title="首頁列表圖片上傳功能"
          desc="提供首頁列表視覺圖片上傳與即時替換作業"
        />
        <PlatformSubItem
          title="使用者管理功能"
          desc="建立與維護後台使用者帳號與管理角色權限"
        />
      </div>
    </TintCard>

    <PlatformRightCard
      top={288}
      tint={TINT_YELLOW}
      moduleName="文件管理"
      featureName="APP 推播訊息設定功能"
      desc="統一設定與維護 APP 推播通知文案與發送配置，強化用戶訊息觸達。"
    />
    <PlatformRightCard
      top={507}
      tint={TINT_GREEN}
      moduleName="預約與掛號管理"
      featureName="診所營運日設定"
      desc="彈性的診所營業與排休日維護機制，確保線上掛號與預約時段準確。"
    />
    <PlatformRightCard
      top={726}
      tint={TINT_PINK}
      moduleName="檢驗設定模組"
      featureName="檢驗分類維護"
      desc="標準化維護各項檢驗分類架構，便於檢驗項目歸類與後續查找設定。"
    />
  </Frame>
);

const IsolationArt = () => (
  <Ink width={736} height={152}>
    <rect x="4" y="10" width="330" height="130" rx="16" fill="#FFFFFF" />
    <rect x="402" y="10" width="330" height="130" rx="16" fill="#FFFFFF" />
    <rect x="26" y="30" width="110" height="28" rx="8" fill={YELLOW} strokeWidth={2.2} />
    <rect x="424" y="30" width="110" height="28" rx="8" fill={GREEN} strokeWidth={2.2} />
    <path d="M26 84H296M26 112H240" strokeWidth={2.8} />
    <path d="M424 84H694M424 112H640" strokeWidth={2.8} />
    <path d="M368 4V146" stroke={RED_HEX} strokeWidth={3.6} strokeDasharray="8 8" />
  </Ink>
);

const ExcelArt = () => (
  <Ink width={736} height={152}>
    <rect x="18" y="10" width="460" height="132" rx="16" fill="#FFFFFF" />
    <path d="M18 54H478M18 96H478M158 10V142M318 10V142" strokeWidth={2.4} />
    <rect x="34" y="22" width="106" height="20" rx="6" fill={GREEN} strokeWidth={1.8} />
    <rect x="518" y="18" width="196" height="116" rx="18" fill="#FFFFFF" />
    <path d="M616 40V92M594 72L616 94L638 72M570 112H662" stroke={OK} strokeWidth={3.4} />
  </Ink>
);

const H2AiOps: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>下半年 · 管理平台 AI 分析功能優化 (1/2)</Eyebrow>
      <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
        強化正測資料隔離與 Excel 報表匯出
      </h2>

      <TintCard tint={TINT_BLUE} style={{ ...abs(X0, 296, 816, 624), padding: '34px 40px' }}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
          <TagPill label="環境資料隔離" bg="#FFFFFF" />
          <span style={{ fontSize: 22, fontWeight: 650, color: NOTE }}>測試 × 正式分離</span>
        </div>
        <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
          優化正式 / 測試 AI 分析報告產生邏輯
        </h3>
        <IsolationArt />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26 }}>
          <HalfYearItem text="明確區隔正式院所與測試環境報告產生邏輯" />
          <HalfYearItem text="測試人員驗證調校，不與院所人員資料衝突" />
          <HalfYearItem text="兼顧正式環境資料純淨度與測試彈性" />
        </div>
      </TintCard>

      <TintCard tint={TINT_GREEN} style={{ ...abs(984, 296, 816, 624), padding: '34px 40px' }}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
          <TagPill label="報表匯出作業" bg="#FFFFFF" />
          <span style={{ fontSize: 22, fontWeight: 700, color: RED_HEX }}>近 2 個月資料</span>
        </div>
        <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
          開發 AI 分析報告匯出 Excel 功能
        </h3>
        <ExcelArt />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26 }}>
          <HalfYearItem text="提供管理平台一鍵匯出 Excel 分析報表" />
          <HalfYearItem text="支援透過 Excel 檢視 2 個月內的報告資料" />
          <HalfYearItem text="便於跨單位追蹤檢核與異常分析留存" />
        </div>
      </TintCard>

      <CircleDoodle x={1560} y={316} w={218} h={66} live={live} delay={0.4} />
    </Frame>
  );
};

const TabUiMockup = () => (
  <div
    style={{
      background: '#FFFFFF',
      borderRadius: 18,
      border: `2.5px solid ${INK_HEX}`,
      padding: '18px 22px',
      height: 172,
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        display: 'flex',
        gap: 12,
        borderBottom: `1.5px solid ${RULE}`,
        paddingBottom: 12,
      }}
    >
      <span
        style={{
          padding: '6px 18px',
          borderRadius: 10,
          background: YELLOW,
          fontSize: 22,
          fontWeight: 750,
          color: INK_HEX,
        }}
      >
        AI 分析
      </span>
      <span
        style={{
          padding: '6px 18px',
          borderRadius: 10,
          background: TINT_BLUE,
          fontSize: 22,
          fontWeight: 650,
          color: BODY,
        }}
      >
        歷史報告
      </span>
    </div>
    <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ width: '88%', height: 14, borderRadius: 6, background: TRACK }} />
      <div style={{ width: '72%', height: 14, borderRadius: 6, background: TRACK }} />
      <div style={{ width: '56%', height: 14, borderRadius: 6, background: TINT_YELLOW }} />
    </div>
  </div>
);

const DualPromptMockup = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, height: 172 }}>
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 18,
        border: `2.5px solid ${INK_HEX}`,
        padding: '16px 20px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ fontSize: 21, fontWeight: 760, color: NOTE, marginBottom: 14 }}>
        AI 指令 A 分析結果
      </div>
      <div style={{ width: '92%', height: 14, borderRadius: 6, background: TINT_BLUE }} />
      <div
        style={{ width: '78%', height: 14, borderRadius: 6, background: TRACK, marginTop: 12 }}
      />
      <div
        style={{ width: '64%', height: 14, borderRadius: 6, background: TRACK, marginTop: 12 }}
      />
    </div>
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 18,
        border: `2.5px solid ${INK_HEX}`,
        padding: '16px 20px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ fontSize: 21, fontWeight: 760, color: RED_HEX, marginBottom: 14 }}>
        AI 指令 B 分析結果
      </div>
      <div style={{ width: '92%', height: 14, borderRadius: 6, background: TINT_PINK }} />
      <div
        style={{ width: '82%', height: 14, borderRadius: 6, background: TRACK, marginTop: 12 }}
      />
      <div
        style={{ width: '70%', height: 14, borderRadius: 6, background: TRACK, marginTop: 12 }}
      />
    </div>
  </div>
);

const H2AiUx: Page = () => (
  <Frame>
    <Eyebrow>下半年 · 管理平台 AI 分析功能優化 (2/2)</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
      放行頁面 Tab 整合與雙指令並排比較
    </h2>

    <TintCard tint={TINT_YELLOW} style={{ ...abs(X0, 296, 816, 624), padding: '34px 40px' }}>
      <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
        <TagPill label="報告放行頁面 UX 升級" bg="#FFFFFF" />
        <span style={{ fontSize: 22, fontWeight: 650, color: BODY }}>單頁切換檢視</span>
      </div>
      <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
        AI 分析與歷史報告合併成 Tab UI
      </h3>
      <TabUiMockup />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
        <HalfYearItem text="將報告放行頁面的 AI 分析與歷史報告 UI 整合為單一 Tab 介面" />
        <HalfYearItem text="讓使用者一鍵切換查看，減少頁面跳轉並優化臨床閱讀體驗" />
      </div>
    </TintCard>

    <TintCard tint={TINT_PINK} style={{ ...abs(984, 296, 816, 624), padding: '34px 40px' }}>
      <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
        <TagPill label="提示詞調校利器" bg="#FFFFFF" />
        <span style={{ fontSize: 22, fontWeight: 650, color: RED_HEX }}>雙 AI 並排比對</span>
      </div>
      <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
        新增 AI 指令比較功能
      </h3>
      <DualPromptMockup />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
        <HalfYearItem text="支援同時執行兩組 AI 提示詞分析同一份檢驗報告" />
        <HalfYearItem text="同畫面比對兩個不同 AI 指令的分析結果，加速提示詞評選" />
      </div>
    </TintCard>
  </Frame>
);

const UplaiNode = ({
  title,
  sub,
  bg,
}: {
  title: string;
  sub: string;
  bg: string;
}) => (
  <div
    style={{
      flex: 1,
      background: bg,
      borderRadius: 20,
      border: `2.5px solid ${INK_HEX}`,
      padding: '24px 28px',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ fontSize: 22, fontWeight: 700, color: RED_HEX, marginBottom: 8 }}>{sub}</div>
    <div style={{ fontSize: 30, fontWeight: 760, color: INK, lineHeight: 1.3 }}>{title}</div>
  </div>
);

const UplaiPillar = ({
  x,
  tint,
  num,
  title,
  desc,
}: {
  x: number;
  tint: string;
  num: string;
  title: string;
  desc: string;
}) => (
  <TintCard tint={tint} style={{ ...abs(x, 606, 536, 308), padding: '32px 36px' }}>
    <TagPill label={num} bg="#FFFFFF" />
    <h3 style={{ margin: '20px 0 12px', fontSize: 34, fontWeight: 760, color: INK }}>{title}</h3>
    <p style={{ margin: 0, fontSize: 27, lineHeight: 1.5, color: BODY }}>{desc}</p>
  </TintCard>
);

const H2UplaiApi: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>下半年 · UPLAIAPI 開發</Eyebrow>
      <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
        客製化排程背景啟動指定對象 AI 分析
      </h2>
      <p style={{ ...abs(X0, 260, 1500), margin: 0, fontSize: 30, lineHeight: 1.45, color: BODY }}>
        於 AI 分析專用 API 新增客製排程能力，支援鎖定特定院所或數名使用者執行背景批次分析
      </p>

      <TintCard tint={TINT_BLUE} style={{ ...abs(X0, 342, W, 226), padding: '32px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, height: '100%' }}>
          <UplaiNode
            sub="01 · 對象篩選條件"
            title="指定院所 ／ 數名特定使用者"
            bg="#FFFFFF"
          />
          <Ink width={56} height={36} style={{ flexShrink: 0 }}>
            <Stroke
              d="M4 18H50M38 7L50 18L38 29"
              color={RED_HEX}
              width={3.6}
              live={live}
              delay={0.35}
            />
          </Ink>
          <UplaiNode
            sub="02 · 排程觸發引擎"
            title="UPLAIAPI 客製化排程"
            bg={TINT_YELLOW}
          />
          <Ink width={56} height={36} style={{ flexShrink: 0 }}>
            <Stroke
              d="M4 18H50M38 7L50 18L38 29"
              color={RED_HEX}
              width={3.6}
              live={live}
              delay={0.6}
            />
          </Ink>
          <UplaiNode
            sub="03 · 非同步執行"
            title="背景程式完成檢驗 AI 分析"
            bg={TINT_GREEN}
          />
        </div>
      </TintCard>

      <UplaiPillar
        x={120}
        tint={TINT_YELLOW}
        num="POINT 01"
        title="精準指定執行範圍"
        desc="可針對特定合作院所或鎖定數名特定使用者的檢驗報告，彈性設定分析名單。"
      />
      <UplaiPillar
        x={692}
        tint={TINT_GREEN}
        num="POINT 02"
        title="背景自動穩定運算"
        desc="由 API 啟動背景程式進行 AI 分析，避免佔用前台即時互動資源。"
      />
      <UplaiPillar
        x={1264}
        tint={TINT_PINK}
        num="POINT 03"
        title="客製排程擴大應用"
        desc="支援不同院所與專案的排程節奏，補足即時觸發以外的批次分析需求。"
      />
    </Frame>
  );
};

const HealthGoIcon = ({ kind }: { kind: 'lite' | 'shop' | 'attr' | 'lab' }) => (
  <Ink width={56} height={56} wobble={1.6}>
    {kind === 'lite' ? (
      <>
        <rect x="14" y="6" width="28" height="44" rx="7" fill="#FFFFFF" />
        <path d="M24 42H32" strokeWidth={3} />
        <Sparkle x={44} y={14} s={0.45} fill={YELLOW} />
      </>
    ) : null}
    {kind === 'shop' ? (
      <>
        <rect x="8" y="14" width="40" height="28" rx="14" fill="#FFFFFF" />
        <circle cx="34" cy="28" r="9" fill={YELLOW} />
      </>
    ) : null}
    {kind === 'attr' ? (
      <>
        <path d="M10 14H46L33 30V44L23 40V30L10 14Z" fill="#FFFFFF" />
      </>
    ) : null}
    {kind === 'lab' ? (
      <>
        <rect x="10" y="14" width="36" height="32" rx="7" fill="#FFFFFF" />
        <path d="M10 24H46M19 9V17M37 9V17" strokeWidth={2.8} />
        <path d="M21 35L26 40L36 29" stroke={OK} strokeWidth={3.2} />
      </>
    ) : null}
  </Ink>
);

const HealthGoCard = ({
  x,
  y,
  num,
  title,
  desc,
  tint,
  icon,
}: {
  x: number;
  y: number;
  num: string;
  title: string;
  desc: string;
  tint: string;
  icon: 'lite' | 'shop' | 'attr' | 'lab';
}) => (
  <TintCard tint={tint} style={{ ...abs(x, y, 816, 298), padding: '32px 40px' }}>
    <div style={{ ...row, justifyContent: 'space-between', marginBottom: 16 }}>
      <TagPill label={num} bg="#FFFFFF" />
      <HealthGoIcon kind={icon} />
    </div>
    <h3 style={{ margin: '0 0 12px', fontSize: 38, fontWeight: 780, color: INK }}>{title}</h3>
    <p style={{ margin: 0, fontSize: 28, lineHeight: 1.5, color: BODY }}>{desc}</p>
  </TintCard>
);

const H2HealthGo: Page = () => (
  <Frame>
    <Eyebrow>下半年 · 健康行動GO</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
      四大產品與成長功能強化行動端服務
    </h2>

    <HealthGoCard
      x={120}
      y={292}
      num="01 · 輕量體驗"
      title="Lite App"
      desc="打造輕量化應用版本，降低開啟與操作負擔，提升行動端流暢度與觸及率。"
      tint={TINT_BLUE}
      icon="lite"
    />
    <HealthGoCard
      x={984}
      y={292}
      num="02 · 平台過渡"
      title="新舊商城切換"
      desc="建立新舊商城雙軌切換機制，確保商務流程平順轉換並維持營運彈性。"
      tint={TINT_YELLOW}
      icon="shop"
    />
    <HealthGoCard
      x={120}
      y={618}
      num="03 · 成效追蹤"
      title="行銷社群投放歸因"
      desc="串接行銷與社群投放歸因邏輯，精準追蹤各推廣管道的導流與轉換表現。"
      tint={TINT_PINK}
      icon="attr"
    />
    <HealthGoCard
      x={984}
      y={618}
      num="04 · 醫療預約"
      title="採檢預約"
      desc="完善線上採檢預約功能，打通用戶於健康行動GO 預約與後續檢驗服務流程。"
      tint={TINT_GREEN}
      icon="lab"
    />
  </Frame>
);

const ArchitectureLayerRow = ({
  top,
  badge,
  badgeBg,
  layerTitle,
  summary,
}: {
  top: number;
  badge: string;
  badgeBg: string;
  layerTitle: string;
  summary: string;
}) => (
  <div
    style={{
      ...abs(X0, top, W, 168),
      borderTop: `1.5px solid ${RULE}`,
      display: 'flex',
      alignItems: 'center',
      gap: 48,
    }}
  >
    <div style={{ width: 390, flexShrink: 0 }}>
      <TagPill label={badge} bg={badgeBg} />
      <div style={{ marginTop: 14, fontSize: 34, fontWeight: 780, color: INK }}>{layerTitle}</div>
    </div>
    <div style={{ fontSize: 28, lineHeight: 1.55, color: BODY }}>{summary}</div>
  </div>
);

const AnnualImpact: Page = () => (
  <Frame>
    <Eyebrow>2026 全年綜整</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>
      從 AI 引擎、營運後台到行動端的完整拼圖
    </h2>

    <ArchitectureLayerRow
      top={300}
      badge="AI 智慧核心層"
      badgeBg={TINT_BLUE}
      layerTitle="管理平台 AI × UPLAIAPI"
      summary="上半年完成 6 大管理模組與放行報告即時分析 API；下半年升級正測資料隔離、2 個月 Excel 匯出、Tab UI 合併、雙指令比較及客製背景排程。"
    />
    <ArchitectureLayerRow
      top={476}
      badge="營運管理底座層"
      badgeBg={TINT_YELLOW}
      layerTitle="新管理平台四大模組"
      summary="完成系統管理（選單、首頁列表設定與圖片上傳、使用者）、文件管理（APP 推播設定）、預約與掛號（診所營運日）與檢驗分類維護。"
    />
    <ArchitectureLayerRow
      top={652}
      badge="終端服務觸點層"
      badgeBg={TINT_GREEN}
      layerTitle="健康行動GO 行動服務"
      summary="推動 Lite App、新舊商城切換、行銷社群投放歸因與採檢預約四大項目，強化用戶入口體驗與行銷可追蹤性。"
    />

    <div
      style={{
        ...abs(X0, 856, W),
        borderTop: `2px solid ${INK_HEX}`,
        paddingTop: 26,
        fontSize: 30,
        fontWeight: 650,
        color: INK,
      }}
    >
      全年節奏：<Highlight>上半年建置 AI 核心與臨床串接，下半年全面補齊營運工具與多端體驗</Highlight>
    </div>
  </Frame>
);

const ClosingArt = ({ live }: { live: boolean }) => (
  <Ink width={440} height={440} style={abs(1340, 240)}>
    <circle cx="220" cy="220" r="175" fill={TINT_YELLOW} stroke="none" />
    <circle cx="220" cy="220" r="115" fill="#FFFFFF" />
    <Stroke
      d="M168 224L204 260L278 176"
      color={OK}
      width={7}
      live={live}
      delay={0.35}
      dur={0.75}
    />
    <Sparkle x={365} y={96} s={1.15} fill={YELLOW} />
    <Sparkle x={88} y={335} s={0.95} fill={PINK} />
    <Sparkle x={380} y={335} s={0.8} fill={GREEN} />
  </Ink>
);

const Closing: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>Thank You · 2026 年度工作成果</Eyebrow>
      <div style={abs(X0, 232, 1140)}>
        <h2 style={headline(114)}>
          持續深化醫療 AI
          <br />
          與數位健康體驗。
        </h2>
      </div>
      <p
        style={{
          ...abs(X0, 540, 960),
          margin: 0,
          fontSize: 34,
          lineHeight: 1.55,
          color: BODY,
        }}
      >
        感謝各跨團隊夥伴在 AI 資料表、SQL Procedure 開發與測試驗證上的協作支援，
        使管理平台、UPLAIAPI 與健康行動GO 各項功能順利交付。
      </p>
      <div style={{ ...abs(X0, 744), fontSize: 32, fontWeight: 700, color: INK }}>
        <Highlight>以上為 2026 年度工作成果報告，敬請交流與指教。</Highlight>
      </div>
      <ClosingArt live={live} />
    </Frame>
  );
};

export const meta: SlideMeta = {
  title: '2026 年度工作成果',
  createdAt: '2026-11-30T05:52:26.007Z',
  theme: 'fieldwork',
};

export const notes: (string | undefined)[] = [
  `大家好，今天向各位彙報 2026 年度的整體工作成果。
今年我們的工作主軸可以分成上下半年兩個階段：上半年聚焦在「管理平台 AI 分析功能」的核心建置與放行報告即時串接；下半年則橫向擴展到「新管理平台功能開發」、「AI 分析進階優化」、「UPLAIAPI 客製化排程」以及「健康行動GO」四大項目。`,
  `這頁先帶大家看全年的交付全貌。
今年在功能面上共落地了 6 大 AI 管理核心模組、7 項新管理平台業務功能、4 項 AI 臨床與維運體驗升級，以及 4 大健康行動GO 重點功能。上半年先把 AI 底座與臨床應用串起來，下半年再強化穩定度、新後台與行動端服務。`,
  `接下來進入 Part 01，分享上半年的工作成果。
上半年最關鍵的任務，是承接同仁設計的 AI 分析資料表與 SQL Procedure，讓 AI 真正進入檢驗報告解讀與放行的日常流程中。`,
  `首先看管理平台 AI 分析的功能設計邏輯，我們將它打造成三個環環相扣的階段。
第一階段接軌資料表並透過 AI 模型管理維護 Azure 最新參數；第二階段結合共用代理人與特定 AI 指令，讓使用者可以直接測試與微調提示詞；第三階段除了協助醫生解讀報告，也同步涵蓋報告查詢、失敗排程重啟與各院所運算成本追蹤。`,
  `在管理平台上，這套機制具體落實為 6 個功能模組：
前面三個「模型、代理人、指令管理」負責參數配置與提示詞設計；後面三個「報告、排程、成本管理」則負責結果檢視、重啟失敗任務，以及追蹤各院所花費的 AI 運算成本，讓營運與開發團隊都有完整的控制介面。`,
  `上半年第二個重點，是透過同仁設計的 SQL Procedure 開發 AI 分析 API，並串接管理平台的「放行報告管理」功能。
現在醫生只要一開啟放行報告，系統就會立即呼叫 API 執行分析並回傳結果，幫助醫生在判讀當下快速掌握病患歷年檢驗項目的數據變化。`,
  `介紹完上半年，接著進入 Part 02 下半年工作成果。
下半年的目標是把平台規模擴大，同時根據實際使用回饋，針對資料安全、報表追蹤、操作介面與背景排程進行全方位優化。`,
  `首先是「新管理平台」的功能開發，一共完成四大模組。
左側的系統管理包含功能選單管理、首頁列表設定、圖片上傳與使用者管理；右側則補齊文件管理的 APP 推播訊息設定、預約掛號的診所營運日設定，以及檢驗設定模組的檢驗分類維護，讓新版後台的基礎營運能力更完整。`,
  `在既有管理平台的 AI 分析功能上，下半年也做了四項重要優化，先看維運面兩項：
第一是優化正式與測試報告的產生邏輯，確保測試人員調校時不會與院所正式資料衝突；第二是開發 Excel 匯出功能，讓使用者能直接匯出並查看兩個月內的 AI 分析報告資料。`,
  `接著看使用體驗面的兩項升級：
左側我們將報告放行頁面的 AI 分析與歷史報告合併成 Tab UI，醫生在同一個頁面就能順暢切換對照；右側則新增 AI 指令比較功能，支援同時跑兩組提示詞分析同一份報告，方便團隊並排評估哪個 AI 提示詞效果最好。`,
  `除了管理平台即時觸發之外，我們也在 UPLAIAPI 開發了客製化排程功能。
當需要針對指定院所或數名特定使用者的檢驗報告進行批次處理時，可以透過這套排程啟動背景程式自動執行 AI 分析，兼顧系統負載與客製彈性。`,
  `最後在終端產品「健康行動GO」方面，下半年推進了四項重點功能：
包含打造輕量化的 Lite App、建立平順過渡的新舊商城切換機制、串接行銷社群投放歸因以量化推廣成效，以及完善線上採檢預約服務。`,
  `總結 2026 全年，我們完成了三層式的完整產品拼圖：
底層有新管理平台 4 大業務模組支撐日常維運，核心層有管理平台 AI 模組與 UPLAIAPI 驅動即時與背景檢驗分析，前端則透過健康行動GO 觸及終端用戶與成長歸因。`,
  `感謝這一年來在資料表設計、SQL Procedure 開發與測試驗證上密切協作的所有同仁。
以上是 2026 年度工作成果彙報，歡迎各位提出問題或交流建議，謝謝大家！`,
];

export default [
  Cover,
  AnnualOverview,
  H1Divider,
  H1AiLoop,
  H1AiModules,
  H1ReleaseApi,
  H2Divider,
  H2NewPlatform,
  H2AiOps,
  H2AiUx,
  H2UplaiApi,
  H2HealthGo,
  AnnualImpact,
  Closing,
] satisfies Page[];
