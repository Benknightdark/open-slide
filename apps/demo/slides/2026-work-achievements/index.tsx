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

const Footer = ({ brand = '2026工作成果' }: { brand?: string }) => {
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
      <div style={abs(X0, 224, 900)}>
        <h1 style={{ ...headline(132), fontSize: 'var(--osd-size-hero)' }}>
          2026
          <br />
          工作成果
        </h1>
      </div>
      <CoverArt live={live} />
    </Frame>
  );
};

const HalfYearItem = ({ text }: { text: string }) => (
  <div style={{ ...row, alignItems: 'flex-start', gap: 14, fontSize: 28, lineHeight: 1.45 }}>
    <CheckBullet />
    <span style={{ color: INK }}>{text}</span>
  </div>
);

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
      <Eyebrow>上半年</Eyebrow>
      <div style={abs(X0, 240, 920)}>
        <h2 style={headline(112)}>
          管理平台 AI
          <br />
          分析功能
        </h2>
      </div>
      <H1DividerArt live={live} />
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
  title,
  desc,
  tint,
  icon,
}: {
  x: number;
  y: number;
  title: string;
  desc: string;
  tint: string;
  icon: 'model' | 'agent' | 'prompt' | 'report' | 'retry' | 'cost';
}) => (
  <TintCard tint={tint} style={{ ...abs(x, y, 536, 304), padding: '30px 36px' }}>
    <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
      <ModuleIcon kind={icon} />
    </div>
    <h3 style={{ margin: '0 0 12px', fontSize: 36, fontWeight: 760, color: INK }}>{title}</h3>
    <p style={{ margin: 0, fontSize: 28, lineHeight: 1.45, color: BODY }}>{desc}</p>
  </TintCard>
);

const H1AiModules: Page = () => (
  <Frame>
    <Eyebrow>上半年</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>管理平台 AI 分析功能</h2>
    <p style={{ ...abs(X0, 252, W), margin: 0, fontSize: 28, lineHeight: 1.4, color: BODY }}>
      透過同仁設計的 AI 分析相關資料表，設計管理平台新功能。
    </p>
    <p style={{ ...abs(X0, 292, W), margin: 0, fontSize: 28, lineHeight: 1.4, color: BODY }}>
      協助醫生解讀檢驗報告，並讓使用者測試提示詞產生結果，以便後續優化和微調。
    </p>

    <AiModuleCard
      x={120}
      y={342}
      title="AI 模型管理"
      desc="管理 Azure 最新的模型參數。"
      tint={TINT_BLUE}
      icon="model"
    />
    <AiModuleCard
      x={692}
      y={342}
      title="AI 代理人管理"
      desc="設計共用提示詞，讓不同的 AI 指令可以套用。"
      tint={TINT_YELLOW}
      icon="agent"
    />
    <AiModuleCard
      x={1264}
      y={342}
      title="AI 指令管理"
      desc="設計提示詞，讓 AI 代理人執行特定工作，如檢驗報告解讀。"
      tint={TINT_GREEN}
      icon="prompt"
    />

    <AiModuleCard
      x={120}
      y={650}
      title="AI 報告管理"
      desc="提供使用者查看 AI 分析報告的資料。"
      tint={TINT_PINK}
      icon="report"
    />
    <AiModuleCard
      x={692}
      y={650}
      title="AI 排程管理"
      desc="協助重啟執行失敗的 AI 分析排程。"
      tint={TINT_BLUE}
      icon="retry"
    />
    <AiModuleCard
      x={1264}
      y={650}
      title="AI 成本管理"
      desc="統計並追蹤各院所目前所花費的 AI 運算成本。"
      tint={TINT_YELLOW}
      icon="cost"
    />
  </Frame>
);

const FlowStepRow = ({ title, desc }: { title: string; desc: string }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 24,
      padding: '18px 0',
      borderTop: `1.5px solid ${RULE}`,
    }}
  >
    <div>
      <div style={{ fontSize: 28, fontWeight: 750, color: INK, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 25, lineHeight: 1.45, color: BODY }}>{desc}</div>
    </div>
  </div>
);

const H1ReleaseApi: Page = () => (
  <Frame>
    <Eyebrow>上半年</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>AI 分析用 API</h2>

    <div style={abs(X0, 294, 880)}>
      <Steps>
        <Step>
          <FlowStepRow title="SQL Procedure" desc="透過同仁設計的 AI 分析相關 SQL Procedure。" />
        </Step>
        <Step>
          <FlowStepRow title="開發 AI 分析用 API" desc="串接管理平台的放行報告管理功能。" />
        </Step>
        <Step>
          <FlowStepRow
            title="醫生開啟報告後"
            desc="系統立即呼叫 API 執行 AI 分析報告並回傳分析結果。"
          />
        </Step>
        <Step>
          <FlowStepRow
            title="病患歷年檢驗項目數據變化"
            desc="協助醫生了解病患歷年檢驗項目數據變化。"
          />
        </Step>
      </Steps>
    </div>

    <TintCard tint={TINT_BLUE} style={abs(1060, 294, 740, 626)}>
      <div style={{ ...row, justifyContent: 'space-between', marginBottom: 16 }}>
        <TagPill label="放行報告管理" bg="#FFFFFF" />
        <span style={{ fontSize: 22, fontWeight: 650, color: NOTE }}>AI 分析</span>
      </div>
      <div style={{ ...row, justifyContent: 'center', height: 420 }}>
        <div
          style={{
            width: 260,
            height: 320,
            padding: 32,
            boxSizing: 'border-box',
            border: `2.5px solid ${INK_HEX}`,
            borderRadius: 24,
            background: '#FFFFFF',
          }}
        >
          <div style={{ height: 28, width: '72%', borderRadius: 8, background: YELLOW }} />
          <div style={{ height: 12, marginTop: 38, borderRadius: 6, background: TRACK }} />
          <div
            style={{ height: 12, width: '82%', marginTop: 18, borderRadius: 6, background: TRACK }}
          />
          <div
            style={{ height: 12, width: '64%', marginTop: 18, borderRadius: 6, background: TRACK }}
          />
          <div style={{ height: 74, marginTop: 30, borderRadius: 12, background: TINT_BLUE }} />
        </div>
      </div>
      <div style={{ marginTop: 18, fontSize: 26, lineHeight: 1.45, color: INK }}>
        病患歷年檢驗項目數據變化
      </div>
    </TintCard>
  </Frame>
);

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
      <Eyebrow>下半年</Eyebrow>
      <div style={abs(X0, 240, 920)}>
        <h2 style={headline(112)}>下半年工作成果</h2>
      </div>
      <H2DividerArt live={live} />
    </Frame>
  );
};

const PlatformSubItem = ({ title }: { title: string }) => (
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
    <div style={{ fontSize: 28, fontWeight: 740, color: INK }}>{title}</div>
  </div>
);

const PlatformRightCard = ({
  top,
  tint,
  moduleName,
  featureName,
}: {
  top: number;
  tint: string;
  moduleName: string;
  featureName: string;
}) => (
  <TintCard tint={tint} style={{ ...abs(940, top, 860, 194), padding: '26px 36px' }}>
    <div style={{ ...row, justifyContent: 'space-between', marginBottom: 10 }}>
      <TagPill label={moduleName} bg="#FFFFFF" />
    </div>
    <div style={{ fontSize: 34, fontWeight: 760, color: INK }}>{featureName}</div>
  </TintCard>
);

const H2NewPlatform: Page = () => (
  <Frame>
    <Eyebrow>下半年</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>新管理平台功能開發</h2>

    <TintCard tint={TINT_BLUE} style={{ ...abs(X0, 288, 780, 632), padding: '32px 36px' }}>
      <div style={{ ...row, justifyContent: 'space-between', marginBottom: 16 }}>
        <TagPill label="系統管理" bg="#FFFFFF" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        <PlatformSubItem title="功能選單管理功能" />
        <PlatformSubItem title="首頁列表設定功能" />
        <PlatformSubItem title="首頁列表圖片上傳功能" />
        <PlatformSubItem title="使用者管理功能" />
      </div>
    </TintCard>

    <PlatformRightCard
      top={288}
      tint={TINT_YELLOW}
      moduleName="文件管理"
      featureName="APP 推播訊息設定功能"
    />
    <PlatformRightCard
      top={507}
      tint={TINT_GREEN}
      moduleName="預約與掛號管理"
      featureName="診所營運日設定"
    />
    <PlatformRightCard
      top={726}
      tint={TINT_PINK}
      moduleName="檢驗設定模組"
      featureName="檢驗分類維護"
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
      <Eyebrow>下半年</Eyebrow>
      <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>管理平台 AI 分析功能優化</h2>

      <TintCard tint={TINT_BLUE} style={{ ...abs(X0, 296, 816, 624), padding: '34px 40px' }}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
          <TagPill label="正式／測試" bg="#FFFFFF" />
        </div>
        <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
          優化正式／測試 AI 分析報告的產生邏輯
        </h3>
        <IsolationArt />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26 }}>
          <HalfYearItem text="確保測試人員和院所人員產生的資料不會有衝突。" />
        </div>
      </TintCard>

      <TintCard tint={TINT_GREEN} style={{ ...abs(984, 296, 816, 624), padding: '34px 40px' }}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
          <TagPill label="近 2 個月" bg="#FFFFFF" />
        </div>
        <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
          AI 分析報告匯出 Excel 功能
        </h3>
        <ExcelArt />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26 }}>
          <HalfYearItem text="讓使用者可以透過 Excel 查看 2 個月內的 AI 分析報告資料。" />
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
        AI 分析結果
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
        AI 分析結果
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
    <Eyebrow>下半年</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>管理平台 AI 分析功能優化</h2>

    <TintCard tint={TINT_YELLOW} style={{ ...abs(X0, 296, 816, 624), padding: '34px 40px' }}>
      <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
        <TagPill label="報告放行頁面" bg="#FFFFFF" />
      </div>
      <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
        AI 分析和歷史報告 UI 合併成 Tab UI
      </h3>
      <TabUiMockup />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
        <HalfYearItem text="讓使用者切換查看。" />
      </div>
    </TintCard>

    <TintCard tint={TINT_PINK} style={{ ...abs(984, 296, 816, 624), padding: '34px 40px' }}>
      <div style={{ ...row, justifyContent: 'space-between', marginBottom: 18 }}>
        <TagPill label="AI 指令比較功能" bg="#FFFFFF" />
      </div>
      <h3 style={{ margin: '0 0 22px', fontSize: 36, fontWeight: 780, lineHeight: 1.25 }}>
        同時跑兩個 AI 提示詞分析檢驗報告
      </h3>
      <DualPromptMockup />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
        <HalfYearItem text="讓使用者可以同時比對兩個不同 AI 的分析結果。" />
      </div>
    </TintCard>
  </Frame>
);

const UplaiNode = ({ title, bg }: { title: string; bg: string }) => (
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
    <div style={{ fontSize: 30, fontWeight: 760, color: INK, lineHeight: 1.3 }}>{title}</div>
  </div>
);

const H2UplaiApi: Page = () => {
  const live = useIsActivePage();
  return (
    <Frame>
      <Eyebrow>下半年</Eyebrow>
      <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>UPLAIAPI - AI 分析用 API</h2>

      <TintCard tint={TINT_BLUE} style={{ ...abs(X0, 342, W, 300), padding: '32px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, height: '100%' }}>
          <UplaiNode title="指定院所或數名使用者的檢驗報告" bg="#FFFFFF" />
          <Ink width={56} height={36} style={{ flexShrink: 0 }}>
            <Stroke
              d="M4 18H50M38 7L50 18L38 29"
              color={RED_HEX}
              width={3.6}
              live={live}
              delay={0.35}
            />
          </Ink>
          <UplaiNode title="客製化排程" bg={TINT_YELLOW} />
          <Ink width={56} height={36} style={{ flexShrink: 0 }}>
            <Stroke
              d="M4 18H50M38 7L50 18L38 29"
              color={RED_HEX}
              width={3.6}
              live={live}
              delay={0.6}
            />
          </Ink>
          <UplaiNode title="啟動背景程式進行 AI 分析" bg={TINT_GREEN} />
        </div>
      </TintCard>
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
  title,
  tint,
  icon,
}: {
  x: number;
  y: number;
  title: string;
  tint: string;
  icon: 'lite' | 'shop' | 'attr' | 'lab';
}) => (
  <TintCard tint={tint} style={{ ...abs(x, y, 816, 298), padding: '32px 40px' }}>
    <div style={{ ...row, justifyContent: 'space-between', marginBottom: 16 }}>
      <HealthGoIcon kind={icon} />
    </div>
    <h3 style={{ margin: '0 0 12px', fontSize: 38, fontWeight: 780, color: INK }}>{title}</h3>
  </TintCard>
);

const H2HealthGo: Page = () => (
  <Frame>
    <Eyebrow>下半年</Eyebrow>
    <h2 style={{ ...abs(X0, 162, W), ...headline(72) }}>健康行動GO</h2>

    <HealthGoCard x={120} y={292} title="Lite App" tint={TINT_BLUE} icon="lite" />
    <HealthGoCard x={984} y={292} title="新舊商城切換" tint={TINT_YELLOW} icon="shop" />
    <HealthGoCard x={120} y={618} title="行銷社群投放歸因" tint={TINT_PINK} icon="attr" />
    <HealthGoCard x={984} y={618} title="採檢預約" tint={TINT_GREEN} icon="lab" />
  </Frame>
);

export const meta: SlideMeta = {
  title: '2026工作成果',
  createdAt: '2026-11-30T05:52:26.007Z',
  theme: 'fieldwork',
};

export default [
  Cover,
  H1Divider,
  H1AiModules,
  H1ReleaseApi,
  H2Divider,
  H2NewPlatform,
  H2AiOps,
  H2AiUx,
  H2UplaiApi,
  H2HealthGo,
] satisfies Page[];
