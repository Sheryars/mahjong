import { useState, useRef, useEffect } from "react";

// ─── MAHJONG TILE SVG COMPONENT ───────────────────────────────────────────────
// Clean, consistent SVG tiles. Ivory face, coloured artwork, English labels.
// All 34 tile types share identical dimensions and border styling.

function Tile({ suit, n, size = 44 }) {
  const W = size;
  const H = Math.round(size * 1.48);
  const R = size * 0.1;   // corner radius
  const shadow = "drop-shadow(0 2px 5px rgba(0,0,0,0.55))";

  // Colours per suit
  const C = {
    man:"#C62828", pin:"#1565C0", bam:"#2E7D32",
    wind:"#4527A0", dragon_R:"#C62828", dragon_G:"#2E7D32", dragon_W:"#455A64",
    flower:"#AD1457"
  };

  // ── Shared tile shell ──────────────────────────────────────────────────────
  // Bevel: light top-left edge, dark bottom-right for 3D feel
  const Shell = ({ col, children }) => (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}
      style={{display:"inline-block",verticalAlign:"middle",filter:shadow}}>
      {/* Shadow base */}
      <rect x={1} y={2} width={W-2} height={H-2} rx={R+1} fill="rgba(0,0,0,0.3)"/>
      {/* Bottom-right dark bevel */}
      <rect x={1} y={1} width={W-2} height={H-2} rx={R} fill="#B8A898"/>
      {/* Top-left light bevel */}
      <rect x={1} y={1} width={W-2} height={(H-2)*0.55} rx={R} fill="#EDE0CC"/>
      {/* Main face */}
      <rect x={W*0.07} y={H*0.05} width={W*0.86} height={H*0.9} rx={R*0.7} fill="#F5EDD8"/>
      {/* Subtle inner shadow */}
      <rect x={W*0.07} y={H*0.05} width={W*0.86} height={H*0.9} rx={R*0.7}
        fill="none" stroke={col} strokeWidth={size*0.02} strokeOpacity="0.15"/>
      {children}
    </svg>
  );

  // ── Circle (Dot) pip layouts ───────────────────────────────────────────────
  const pipLayouts = {
    1:[[.5,.5]],
    2:[[.5,.28],[.5,.72]],
    3:[[.5,.21],[.5,.5],[.5,.79]],
    4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],
    5:[[.28,.21],[.72,.21],[.5,.5],[.28,.79],[.72,.79]],
    6:[[.28,.2],[.72,.2],[.28,.5],[.72,.5],[.28,.8],[.72,.8]],
    7:[[.28,.18],[.72,.18],[.28,.47],[.72,.47],[.5,.32],[.28,.77],[.72,.77]],
    8:[[.25,.16],[.5,.16],[.75,.16],[.25,.44],[.75,.44],[.25,.72],[.5,.72],[.75,.72]],
    9:[[.22,.16],[.5,.16],[.78,.16],[.22,.44],[.5,.44],[.78,.44],[.22,.72],[.5,.72],[.78,.72]],
  };

  // ── CIRCLES (Dots) ─────────────────────────────────────────────────────────
  if (suit === "pin") {
    const col = C.pin;
    const pips = pipLayouts[n] || [];
    const fx = W*0.1, fy = H*0.07;
    const fw = W*0.8, fh = H*0.79;
    const r = n >= 8 ? fw*0.13 : n >= 6 ? fw*0.14 : n >= 4 ? fw*0.15 : fw*0.17;
    return (
      <Shell col={col}>
        {/* Number label top-left */}
        <text x={W*0.17} y={H*0.095} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.19} fontWeight="900" fontFamily="Arial,sans-serif">{n}</text>
        {/* Pips */}
        {pips.map(([px,py],i) => (
          <g key={i}>
            <circle cx={fx+px*fw} cy={fy+py*fh} r={r} fill={i===4&&n===5?"#C62828":col}/>
            <circle cx={fx+px*fw-r*0.28} cy={fy+py*fh-r*0.32} r={r*0.35} fill="rgba(255,255,255,0.4)"/>
          </g>
        ))}
        {/* "DOT" label bottom */}
        <text x={W*0.5} y={H*0.935} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.14} fontWeight="800" fontFamily="Arial,sans-serif"
          letterSpacing="0.8" opacity="0.7">DOT</text>
      </Shell>
    );
  }

  // ── BAMBOO ─────────────────────────────────────────────────────────────────
  if (suit === "bam") {
    const col = C.bam;
    // Stalk grid positions
    const stalkLayouts = {
      1:[[.5,.5]], 2:[[.32,.5],[.68,.5]], 3:[[.5,.26],[.5,.5],[.5,.74]],
      4:[[.32,.26],[.68,.26],[.32,.74],[.68,.74]],
      5:[[.32,.18],[.68,.18],[.5,.5],[.32,.82],[.68,.82]],
      6:[[.32,.18],[.68,.18],[.32,.5],[.68,.5],[.32,.82],[.68,.82]],
      7:[[.5,.12],[.32,.32],[.68,.32],[.32,.55],[.68,.55],[.32,.78],[.68,.78]],
      8:[[.32,.12],[.68,.12],[.32,.35],[.68,.35],[.32,.58],[.68,.58],[.32,.81],[.68,.81]],
      9:[[.2,.12],[.5,.12],[.8,.12],[.2,.43],[.5,.43],[.8,.43],[.2,.74],[.5,.74],[.8,.74]],
    };
    const pos = stalkLayouts[n] || [];
    const fx = W*0.1, fy = H*0.1;
    const fw = W*0.8, fh = H*0.74;
    const sw = n >= 7 ? fw*0.18 : fw*0.22;
    const sh = n >= 7 ? fh*0.17 : fh*0.22;
    return (
      <Shell col={col}>
        <text x={W*0.17} y={H*0.095} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.19} fontWeight="900" fontFamily="Arial,sans-serif">{n}</text>
        {pos.map(([px,py],i) => {
          const cx = fx+px*fw, cy = fy+py*fh;
          const stalkCol = i===2&&n===5?"#C62828":col;
          return (
            <g key={i}>
              <rect x={cx-sw/2} y={cy-sh/2} width={sw} height={sh} rx={sw*0.38} fill={stalkCol}/>
              {/* Joint ring */}
              <rect x={cx-sw/2-0.5} y={cy-sh*0.06} width={sw+1} height={sh*0.18}
                rx={sw*0.3} fill="rgba(0,0,0,0.18)"/>
              {/* Highlight */}
              <rect x={cx-sw*0.3} y={cy-sh*0.35} width={sw*0.22} height={sh*0.45}
                rx={sw*0.12} fill="rgba(255,255,255,0.35)"/>
            </g>
          );
        })}
        <text x={W*0.5} y={H*0.935} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.14} fontWeight="800" fontFamily="Arial,sans-serif"
          letterSpacing="0.8" opacity="0.7">BAM</text>
      </Shell>
    );
  }

  // ── CHARACTERS ─────────────────────────────────────────────────────────────
  if (suit === "man") {
    const col = C.man;
    const nums = ["一","二","三","四","五","六","七","八","九"];
    return (
      <Shell col={col}>
        {/* English number top */}
        <text x={W*0.5} y={H*0.26} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.45} fontWeight="900" fontFamily="Arial Black,Arial,sans-serif"
          letterSpacing="-1">{n}</text>
        {/* CHR label */}
        <text x={W*0.5} y={H*0.935} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.14} fontWeight="800" fontFamily="Arial,sans-serif"
          letterSpacing="0.8" opacity="0.7">CHR</text>
        {/* Decorative divider line */}
        <line x1={W*0.15} y1={H*0.43} x2={W*0.85} y2={H*0.43}
          stroke={col} strokeWidth={size*0.02} strokeOpacity="0.2"/>
        {/* Chinese character below divider — decorative */}
        <text x={W*0.5} y={H*0.67} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.3} fontWeight="700" opacity="0.55">{nums[n-1]}</text>
      </Shell>
    );
  }

  // ── WINDS ──────────────────────────────────────────────────────────────────
  if (suit === "wind") {
    const configs = {
      E:{ col:C.wind,    bg:"#EDE7F6", letter:"E", full:"EAST",  char:"東" },
      S:{ col:"#0277BD", bg:"#E1F5FE", letter:"S", full:"SOUTH", char:"南" },
      W:{ col:"#4E342E", bg:"#EFEBE9", letter:"W", full:"WEST",  char:"西" },
      N:{ col:"#1B5E20", bg:"#E8F5E9", letter:"N", full:"NORTH", char:"北" },
    };
    const cfg = configs[n] || configs.E;
    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}
        style={{display:"inline-block",verticalAlign:"middle",filter:shadow}}>
        <rect x={1} y={2} width={W-2} height={H-2} rx={R+1} fill="rgba(0,0,0,0.3)"/>
        <rect x={1} y={1} width={W-2} height={H-2} rx={R} fill="#B8A898"/>
        <rect x={1} y={1} width={W-2} height={(H-2)*0.55} rx={R} fill="#EDE0CC"/>
        <rect x={W*0.07} y={H*0.05} width={W*0.86} height={H*0.9} rx={R*0.7} fill={cfg.bg}/>
        {/* Coloured band */}
        <rect x={W*0.07} y={H*0.22} width={W*0.86} height={H*0.52} rx={0} fill={cfg.col} opacity="0.1"/>
        {/* Large letter */}
        <text x={W*0.5} y={H*0.46} textAnchor="middle" dominantBaseline="middle"
          fill={cfg.col} fontSize={size*0.52} fontWeight="900" fontFamily="Arial Black,Arial,sans-serif">{cfg.letter}</text>
        {/* Full name */}
        <text x={W*0.5} y={H*0.78} textAnchor="middle" dominantBaseline="middle"
          fill={cfg.col} fontSize={size*0.14} fontWeight="800" fontFamily="Arial,sans-serif"
          letterSpacing="0.5">{cfg.full}</text>
        {/* WIND label */}
        <text x={W*0.5} y={H*0.935} textAnchor="middle" dominantBaseline="middle"
          fill={cfg.col} fontSize={size*0.13} fontWeight="700" fontFamily="Arial,sans-serif"
          opacity="0.6">WIND</text>
      </svg>
    );
  }

  // ── DRAGONS ────────────────────────────────────────────────────────────────
  if (suit === "dragon") {
    const configs = {
      R:{ col:C.dragon_R, bg:"#FFEBEE", label:"RED",   symbol:"中", symCol:"#C62828" },
      G:{ col:C.dragon_G, bg:"#E8F5E9", label:"GREEN", symbol:"發", symCol:"#2E7D32" },
      W:{ col:C.dragon_W, bg:"#ECEFF1", label:"WHITE", symbol:"□", symCol:"#455A64" },
    };
    const cfg = configs[n] || configs.R;
    const isW = n === "W";
    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}
        style={{display:"inline-block",verticalAlign:"middle",filter:shadow}}>
        <rect x={1} y={2} width={W-2} height={H-2} rx={R+1} fill="rgba(0,0,0,0.3)"/>
        <rect x={1} y={1} width={W-2} height={H-2} rx={R} fill="#B8A898"/>
        <rect x={1} y={1} width={W-2} height={(H-2)*0.55} rx={R} fill="#EDE0CC"/>
        <rect x={W*0.07} y={H*0.05} width={W*0.86} height={H*0.9} rx={R*0.7} fill={cfg.bg}/>
        {/* Coloured top stripe */}
        <rect x={W*0.07} y={H*0.05} width={W*0.86} height={H*0.14} rx={R*0.7} fill={cfg.col}/>
        {/* Label in stripe */}
        <text x={W*0.5} y={H*0.12} textAnchor="middle" dominantBaseline="middle"
          fill="white" fontSize={size*0.15} fontWeight="800" fontFamily="Arial,sans-serif"
          letterSpacing="0.5">{cfg.label}</text>
        {/* Symbol - large */}
        {isW ? (
          <rect x={W*0.2} y={H*0.26} width={W*0.6} height={H*0.45}
            rx={size*0.06} fill="none" stroke={cfg.symCol} strokeWidth={size*0.06}/>
        ) : (
          <text x={W*0.5} y={H*0.54} textAnchor="middle" dominantBaseline="middle"
            fill={cfg.symCol} fontSize={size*0.5} fontWeight="900">{cfg.symbol}</text>
        )}
        {/* DRAGON label */}
        <text x={W*0.5} y={H*0.935} textAnchor="middle" dominantBaseline="middle"
          fill={cfg.col} fontSize={size*0.13} fontWeight="700" fontFamily="Arial,sans-serif"
          opacity="0.7">DRAGON</text>
      </svg>
    );
  }

  // ── FLOWERS ────────────────────────────────────────────────────────────────
  if (suit === "flower") {
    const col = C.flower;
    const emojis = ["🌸","🌺","🌼","🌻","🍀","🌿","🎋","🌱"];
    const e = typeof n === "number" ? emojis[(n-1)%8] : "🌸";
    return (
      <Shell col={col}>
        <text x={W*0.5} y={H*0.46} textAnchor="middle" dominantBaseline="middle"
          fontSize={size*0.38}>{e}</text>
        <text x={W*0.5} y={H*0.78} textAnchor="middle" dominantBaseline="middle"
          fill={col} fontSize={size*0.14} fontWeight="800" fontFamily="Arial,sans-serif"
          letterSpacing="0.5">FLOWER</text>
        {typeof n==="number"&&(
          <text x={W*0.5} y={H*0.93} textAnchor="middle" dominantBaseline="middle"
            fill={col} fontSize={size*0.13} fontFamily="Arial,sans-serif" opacity="0.55">#{n}</text>
        )}
      </Shell>
    );
  }

  // ── FACE DOWN ──────────────────────────────────────────────────────────────
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}
      style={{display:"inline-block",verticalAlign:"middle",filter:shadow}}>
      <rect x={1} y={2} width={W-2} height={H-2} rx={R+1} fill="rgba(0,0,0,0.3)"/>
      <rect x={1} y={1} width={W-2} height={H-2} rx={R} fill="#1A237E"/>
      {/* Diamond cross-hatch pattern */}
      {[0.3,0.5,0.7].flatMap(fy=>[0.3,0.5,0.7].map(fx=>(
        <circle key={`${fx}${fy}`} cx={fx*W} cy={fy*H} r={size*0.055} fill="#3949AB" opacity="0.6"/>
      )))}
      <rect x={W*0.1} y={H*0.07} width={W*0.8} height={H*0.86} rx={R*0.6}
        fill="none" stroke="#5C6BC0" strokeWidth={size*0.04}/>
    </svg>
  );
}

// SUIT_COLORS referenced in scoring wizard chip colours
const SUIT_COLORS = {
  man:"#C62828", pin:"#1565C0", bam:"#2E7D32",
  wind:"#4527A0", dragon:"#E65100", flower:"#AD1457"
};

function MeldGroup({ tiles, label, tileSize, accentColor }) {
  return <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
    <div style={{display:"flex",gap:tileSize*.05,flexWrap:"wrap",justifyContent:"center"}}>
      {tiles.map((t,i)=><Tile key={i} suit={t.suit} n={t.n} size={tileSize}/>)}
    </div>
    {label&&<div style={{fontSize:Math.max(9,tileSize*.22),color:accentColor||"var(--mj-muted)",letterSpacing:.6,textTransform:"uppercase",fontWeight:700,background:"rgba(0,0,0,0.25)",borderRadius:4,padding:"1px 6px"}}>{label}</div>}
  </div>;
}

function HandDiagram({ groups, accentColor, tileSize=42 }) {
  if(!groups||groups.length===0) return null;
  return <div style={{padding:"16px 14px 12px",background:"#0D0B08",borderRadius:12,marginTop:10,overflowX:"auto"}}>
    <div style={{display:"flex",gap:12,alignItems:"flex-end",flexWrap:"wrap",minWidth:"min-content"}}>
      {groups.map((g,i)=><MeldGroup key={i} tiles={g.tiles} label={g.label} tileSize={tileSize} accentColor={accentColor}/>)}
    </div>
  </div>;
}

// ─── DUBAI SCORING DATA ───────────────────────────────────────────────────────
// All points from the Dubai Mah Jong 2025 rulebook + Scoring Booklet

const DXB_SCORE = {
  // Anetum class sheet is the table base. Self-pick stays 5 (MM DXB; Anetum photo reads 1).
  mahjong: 5,
  closing: 5,
  // +1 on the hand when East wins OR East discards the Mahjong tile (Mahjong Dubai house rule)
  east_dealer: 1,
  self_pick: 5,
  self_pick_flower_wall: 5,
  concealed_discard: 5,
  concealed_self_pick: 10,
  fully_exposed_discard: 15,
  fully_exposed_self_pick: 15,
  win_within_7: 50,
  win_within_4: 80,
  seabed: 20,
  earthly: 90,
  heavenly: 100,
  rob_gong: 10,
  per_flower: 1,
  flower_of_seat: 1,
  mixed_bouquet: 5,
  pure_bouquet: 10,
  seven_flowers: 20,
  seven_flowers_by_round: { E: 20, S: 22, W: 24, N: 26 },
  eight_flowers: 40,
  no_flowers: 1,
  no_honours: 1,
  no_flowers_no_honours: 5,
  no_flowers_no_honours_all_sheung: 15,
  good_eye: 2,
  calling_by_pairs: 2,
  true_single_wait: 2,
  false_single_wait: 2,
  two_suit: 5,
  two_suit_no_honour_no_flower: 15,
  semi_pure: 30,
  pure_suit: 90,
  all_five_suits: 10,
  pure_honor: 140,
  all_sheung: 5,
  all_sheung_no_honours_no_flowers: 15,
  step_up: 5,
  all_step_up: 20,
  mix_dragon_exposed: 5,
  mix_dragon_concealed: 10,
  pure_dragon_exposed: 15,
  pure_dragon_concealed: 20,
  brother_2: 5, brother_3: 15, brother_4: 30,
  sister_2: 3, sister_3: 10, sister_4: 25, sister_5: 40,
  all_pong: 25,
  pong_wind: 1, pong_wind_seat: 1, pong_wind_round: 1,
  little_3_winds: 15, big_3_winds: 30, little_4_winds: 60, big_4_winds: 80,
  pong_dragon: 2, little_dragon: 20, big_dragon: 40,
  sister_pong_2: 5, sister_pong_3: 15,
  uncle_pong_2: 5, uncle_pong_3: 15, uncle_pong_4: 30, uncle_pong_5: 60, uncle_pong_6: 80,
  concealed_pong_2: 5, concealed_pong_3: 15, concealed_pong_4: 30,
  concealed_pong_5: 80, concealed_pong_5_self_no_gong: 100,
  open_gong: 1, concealed_gong: 2,
  concealed_gong_collect: 5,
  // Quick-action flower collect (house rule): flat points from EACH other player (not per flower)
  flower_collect_same_color: 10,
  flower_collect_mixed: 5,
  four_in_2: 5, four_in_3: 15, four_in_4: 20,
  no_terminals: 5, no_terminals_no_honours: 5,
  all_terminals_with_honours: 20, all_terminals_no_honours: 40,
  terminal_pong_pure: 5, terminal_pong_mix_2: 20,
  terminal_sheung_pure: 5, terminal_sheung_mix_2: 20,
  nico_nico: 40, nico_nico_1gong: 10, nico_nico_2gong: 25,
  orphan_13: 90, orphan_16: 50, orphan_16_19: 10, orphan_16_sisters: 5,
  jade: 20, ruby: 20, diamond: 20, chicken: 20,
  false_mahjong: 25,
  chasing_wind_dragon: 5, chasing_suit: 10,
  draw_bank: 5,
};

function dxbDragonRuns(ans) {
  const raw = ans.dragon_runs ?? ans.dragon_run;
  if (Array.isArray(raw)) return raw.filter(id => id && id !== "none");
  if (raw && raw !== "none") return [raw];
  return [];
}

function dxbHasHonours(ans) {
  if (["pure", "two_suit", "two_suit_clean"].includes(ans.suit_type)) return false;
  if (ans.suit_type === "semi_pure" || ans.suit_type === "all_five" || ans.suit_type === "pure_honor") return true;
  if (Number(ans.pong_dragon || 0) > 0 || Number(ans.pong_wind || 0) > 0) return true;
  return ans.honour_pair === true;
}

// ─── DUBAI SCORING WIZARD QUESTIONS ──────────────────────────────────────────
// Redesigned: fewer steps, grouped logically, each option has tiles shown inline

const DXB_QUESTIONS = [

  // ── STEP 1: Win type — skipped if already chosen on the score sheet ──
  { id:"win_type", cat:"🏆 How did you win?",
    q:"Pick your win type",
    hint:"This determines your base points",
    type:"single",
    skip:(ans)=>!!ans._sheetWinType,
    opts:[
      { id:"discard",          label:"Discard Win",          sub:"Only discarder pays",         emoji:"♟️",
        tiles:[{suit:"bam",n:5}] },
      { id:"self_pick",        label:"Self Pick",            sub:"All pay · East +1 · +5",     emoji:"🤲",
        tiles:[{suit:"pin",n:3}] },
      { id:"self_pick_flower", label:"Self Pick (Flower Wall)", sub:"+5 pts · All pay · East +1", emoji:"🌸",
        tiles:[{suit:"flower",n:1}] },
      { id:"seabed",           label:"Last Tile from Wall",  sub:"Seabed +20 pts",             emoji:"🌊",
        tiles:[{suit:"man",n:9}] },
      { id:"within_7",         label:"Win within 7 tiles",   sub:"+50 pts",                    emoji:"⚡",
        tiles:[] },
      { id:"within_4",         label:"Human Hand (within 4)",sub:"+80 pts",                    emoji:"🏃",
        tiles:[] },
      { id:"earthly",          label:"Earthly Hand",         sub:"First East discard · 90 pts", emoji:"🌍",
        tiles:[] },
      { id:"heavenly",         label:"Heavenly Hand",        sub:"Dealer wins on deal · 100 pts", emoji:"☁️",
        tiles:[] },
    ]
  },

  // Follow-up only when the sheet already picked self pick / discard
  { id:"win_extra", cat:"🏆 How did you win?",
    q:"Any special win?",
    hint:"These add on top of discard or self-pick. Heavenly / Earthly replace the rest.",
    type:"single",
    skip:(ans)=>!ans._sheetWinType,
    opts:[
      { id:"none",             label:"None",                    sub:"Keep the win you already picked", emoji:"✅", tiles:[] },
      { id:"self_pick_flower", label:"Self Pick (Flower Wall)", sub:"+5 pts on top of self-pick",     emoji:"🌸",
        hide:(ans)=>ans.win_type!=="self_pick",
        tiles:[{suit:"flower",n:1}] },
      { id:"seabed",           label:"Last Tile from Wall",     sub:"Seabed +20 pts",                 emoji:"🌊",
        tiles:[{suit:"man",n:9}] },
      { id:"within_7",         label:"Win within 7 tiles",      sub:"+50 pts",                        emoji:"⚡", tiles:[] },
      { id:"within_4",         label:"Human Hand (within 4)",   sub:"+80 pts",                        emoji:"🏃", tiles:[] },
      { id:"rob_gong",         label:"Robbed a Gong",           sub:"+10 pts",                        emoji:"🥷", tiles:[] },
      { id:"earthly",          label:"Earthly Hand",            sub:"First East discard · 90 pts",    emoji:"🌍",
        hide:(ans)=>ans.win_type!=="discard", tiles:[] },
      { id:"heavenly",         label:"Heavenly Hand",           sub:"Dealer wins on deal · 100 pts",  emoji:"☁️",
        hide:(ans)=>ans.win_type!=="self_pick", tiles:[] },
    ]
  },

  // ── STEP 2: Concealed / Exposed ──
  { id:"exposed", cat:"🙈 Hand visibility",
    q:"Was your hand concealed or exposed?",
    hint:"Concealed = no tiles shown to others (except flowers & gongs)",
    type:"single",
    skip:(ans)=>["earthly","heavenly","within_7"].includes(ans.win_type),
    opts:[
      { id:"normal",         label:"Normal",          sub:"Mix of shown & hidden tiles", emoji:"🃏",
        tiles:[{suit:"bam",n:2},{suit:"back",n:""},{suit:"back",n:""}] },
      { id:"fully_concealed",label:"Fully Concealed", sub:"+5 discard / +10 self pick", emoji:"🙈",
        tiles:[{suit:"back",n:""},{suit:"back",n:""},{suit:"back",n:""}] },
      { id:"fully_exposed",  label:"Fully Exposed",   sub:"Last Man Standing · +15 · No Closing", emoji:"👁️",
        tiles:[{suit:"pin",n:4},{suit:"pin",n:5},{suit:"pin",n:6}] },
    ]
  },

  // ── STEP 3: Closing + East in one screen ──
  { id:"closing", cat:"📣 Closing",
    q:"Did you Close your hand?",
    hint:"Close = turning tiles face-down to declare tenpai. +5 pts. East Seat / Dealer is a separate +1 when East wins or East discards the Mahjong tile.",
    type:"boolean",
    skip:(ans)=>["earthly","heavenly"].includes(ans.win_type)||ans.exposed==="fully_exposed",
  },

  // ── STEP 4: Flowers ──
  { id:"flower_count", cat:"🌸 Flowers",
    q:"How many Flower tiles?",
    hint:"Each flower = 1 pt. Matching seat flower = +1 extra",
    type:"number", min:0, max:8,
    tiles:[{suit:"flower",n:1},{suit:"flower",n:2}]
  },
  { id:"seat_flowers", cat:"🌸 Flowers",
    q:"How many match your seat number?",
    hint:"E.g. East player = flowers #1. Matching seat = +1 bonus each",
    type:"number", min:0, max:4,
    skip:(ans)=>Number(ans.flower_count)===0,
    tiles:[{suit:"flower",n:1}]
  },
  { id:"bouquet", cat:"🌸 Flowers",
    q:"Bouquet bonus?",
    hint:"Mixed = one red + one blue 1-4. Pure = full set same colour",
    type:"single",
    skip:(ans)=>Number(ans.flower_count)<2,
    opts:[
      { id:"none",  label:"No Bouquet",                          emoji:"❌", tiles:[] },
      { id:"mixed", label:"Mixed Bouquet",   sub:"Red+Blue 1-4 · All pay 5 pts immediately", emoji:"💐",
        tiles:[{suit:"flower",n:1},{suit:"flower",n:3}] },
      { id:"pure",  label:"Pure Bouquet",    sub:"Full set same colour · All pay 10 pts",    emoji:"🌺",
        tiles:[{suit:"flower",n:1},{suit:"flower",n:2}] },
      { id:"both",  label:"Both Bouquets",   sub:"Mixed + Pure",                             emoji:"🌸",
        tiles:[{suit:"flower",n:1},{suit:"flower",n:2},{suit:"flower",n:3}] },
    ]
  },

  // ── STEP 5: Eyes + Wait together ──
  { id:"eyes_wait", cat:"👀 Eyes & Wait",
    q:"Pair (Eyes) and waiting type",
    hint:"Good Eye = pair of 2s, 5s or 8s. True Single = only 1 tile can win",
    type:"dual_choice",
    fields:[
      { id:"good_eye",  label:"Good Eye?",   sub:"Pair of 2s, 5s or 8s = +2 pts", emoji:"👀",
        type:"bool", tiles:[{suit:"pin",n:2},{suit:"pin",n:2}] },
      { id:"wait_type", label:"Wait type",   emoji:"⏳",
        type:"select", opts:[
          {id:"normal", label:"Normal wait",      emoji:"✅"},
          {id:"single", label:"True Single Wait", emoji:"🎯", sub:"+2 pts"},
          {id:"false",  label:"False Single Wait",emoji:"↔️", sub:"+2 · min 3 tiles"},
          {id:"pairs",  label:"Calling by Pairs", emoji:"👥", sub:"+2 pts"},
        ]
      },
    ]
  },

  // ── STEP 6: Hand type ──
  { id:"hand_type", cat:"🀄 Hand type",
    q:"What kind of hand?",
    hint:"Look at your 5 melds — are they all sequences, all triplets, or mixed?",
    type:"single",
    opts:[
      { id:"all_sheung", label:"All Sheung",   sub:"All 5 melds are sequences · +5 pts", emoji:"〰️",
        tiles:[{suit:"man",n:1},{suit:"man",n:2},{suit:"man",n:3}] },
      { id:"all_pong",   label:"All Pong",     sub:"All 5 melds are triplets · +25 pts", emoji:"🎲",
        tiles:[{suit:"pin",n:7},{suit:"pin",n:7},{suit:"pin",n:7}] },
      { id:"special",    label:"Special Hand", sub:"Nico Nico / Orphans / Jade / Ruby / Diamond", emoji:"⭐",
        tiles:[] },
      { id:"mixed",      label:"Mixed",        sub:"Mix of sequences and triplets", emoji:"🃏",
        tiles:[{suit:"bam",n:3},{suit:"bam",n:4},{suit:"bam",n:5},{suit:"man",n:9},{suit:"man",n:9},{suit:"man",n:9}] },
    ]
  },

  // ── STEP 7: Special hand (only if special selected) ──
  { id:"special_hand", cat:"⭐ Special Hand",
    q:"Which special hand?",
    type:"single",
    skip:(ans)=>ans.hand_type!=="special",
    opts:[
      { id:"nico",     label:"Nico Nico",    sub:"7 pairs + 1 pong · 40 pts · No Closing",  emoji:"🎭",
        tiles:[{suit:"man",n:2},{suit:"man",n:2},{suit:"pin",n:4},{suit:"pin",n:4},{suit:"bam",n:9},{suit:"bam",n:9},{suit:"bam",n:9}] },
      { id:"orphan13", label:"13 Orphans",   sub:"90 pts · No Closing",                     emoji:"🃏",
        tiles:[{suit:"man",n:1},{suit:"man",n:9},{suit:"wind",n:"E"},{suit:"dragon",n:"G"}] },
      { id:"orphan16", label:"16 Orphans",   sub:"50 pts · No Closing",                     emoji:"🃏",
        tiles:[{suit:"man",n:1},{suit:"pin",n:9},{suit:"wind",n:"S"},{suit:"dragon",n:"W"}] },
      { id:"chicken",  label:"Chicken Hand", sub:"Only 1 pt before Mahjong · 20 + 5",       emoji:"🐔", tiles:[] },
      { id:"jade",     label:"Jade Hand",    sub:"Green Dragon pong + all Bamboo · 20 pts", emoji:"💚",
        tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"bam",n:3},{suit:"bam",n:4},{suit:"bam",n:5}] },
      { id:"ruby",     label:"Ruby Hand",    sub:"Red Dragon pong + all Characters · 20 pts",emoji:"❤️",
        tiles:[{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"man",n:6},{suit:"man",n:7},{suit:"man",n:8}] },
      { id:"diamond",  label:"Diamond Hand", sub:"White Dragon pong + all Circles · 20 pts",emoji:"💎",
        tiles:[{suit:"dragon",n:"W"},{suit:"dragon",n:"W"},{suit:"dragon",n:"W"},{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4}] },
    ]
  },

  // ── STEP 8: Suit ──
  { id:"suit_type", cat:"🎨 Suit pattern",
    q:"What suits are in the hand?",
    type:"single",
    skip:(ans)=>ans.hand_type==="special",
    opts:[
      { id:"mixed",        label:"Mixed suits",        sub:"All 3 suits + honours",              emoji:"🌈",
        tiles:[{suit:"man",n:3},{suit:"pin",n:5},{suit:"bam",n:7}] },
      { id:"two_suit",     label:"Two suits, no honours",sub:"Suit tiles only · flowers OK · +5", emoji:"🔵",
        tiles:[{suit:"man",n:4},{suit:"man",n:5},{suit:"man",n:6},{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4}] },
      { id:"two_suit_clean",label:"Two suits, no honours, no flowers", sub:"+15 pts",            emoji:"⚪",
        tiles:[{suit:"man",n:7},{suit:"man",n:8},{suit:"man",n:9},{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3}] },
      { id:"semi_pure",    label:"Semi Pure",          sub:"One suit + honours · +30 pts",       emoji:"🟡",
        tiles:[{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6},{suit:"wind",n:"E"},{suit:"dragon",n:"G"}] },
      { id:"pure",         label:"Pure Suit",          sub:"One suit only · +90 pts",            emoji:"🟢",
        tiles:[{suit:"pin",n:1},{suit:"pin",n:3},{suit:"pin",n:5},{suit:"pin",n:7},{suit:"pin",n:9}] },
      { id:"pure_honor",   label:"Pure Honour",        sub:"Winds + dragons only · +140 pts",    emoji:"⬛",
        hide:(ans)=>ans.hand_type==="all_sheung",
        tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"S"},{suit:"dragon",n:"G"},{suit:"dragon",n:"R"}] },
      { id:"all_five",     label:"All 5 Suits",        sub:"3 suits + winds + dragons · +10 pts",emoji:"🌈",
        hide:(ans)=>ans.hand_type==="all_sheung",
        tiles:[{suit:"man",n:1},{suit:"pin",n:1},{suit:"bam",n:1},{suit:"wind",n:"E"},{suit:"dragon",n:"G"}] },
    ]
  },

  // ── STEP 9: Honours (dragons + winds) ──
  { id:"honour_pair", cat:"🎨 Suit pattern",
    q:"Is the pair winds or dragons?",
    hint:"All Sheung can still have an honour pair. That blocks the clean +15.",
    type:"boolean",
    skip:(ans)=>ans.hand_type!=="all_sheung"||["pure","two_suit","two_suit_clean"].includes(ans.suit_type),
    tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"}]
  },
  { id:"pong_dragon", cat:"🐉 Dragons",
    q:"How many Dragon Pongs/Gongs?",
    hint:"Red 中, Green 發, White 白 — 2 pts each",
    type:"number", min:0, max:3,
    skip:(ans)=>ans.suit_type==="pure"||ans.suit_type==="two_suit"||ans.suit_type==="two_suit_clean"||ans.hand_type==="special"||ans.hand_type==="all_sheung",
    tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"}]
  },
  { id:"dragon_combo", cat:"🐉 Dragons",
    q:"Dragon combination?",
    type:"single",
    skip:(ans)=>ans.hand_type==="all_sheung"||Number(ans.pong_dragon)<2,
    opts:[
      { id:"none",  label:"No combo",      emoji:"❌", tiles:[] },
      { id:"little",label:"Little Dragon", sub:"2 pongs + dragon pair · +20 pts", emoji:"🐉",
        tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"W"},{suit:"dragon",n:"W"}] },
      { id:"big",   label:"Big Dragon",    sub:"All 3 pongs · +40 pts", emoji:"🔥",
        tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"W"},{suit:"dragon",n:"W"},{suit:"dragon",n:"W"}] },
    ]
  },
  { id:"pong_wind", cat:"💨 Winds",
    q:"How many Wind Pongs/Gongs?",
    hint:"1 pt each + 1 bonus if it's your seat wind + 1 bonus if it's the round wind",
    type:"number", min:0, max:4,
    skip:(ans)=>ans.suit_type==="pure"||ans.suit_type==="two_suit"||ans.suit_type==="two_suit_clean"||ans.hand_type==="special"||ans.hand_type==="all_sheung",
    tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"}]
  },
  { id:"wind_seat", cat:"💨 Winds",
    q:"Does a wind pong match the winner's seat?",
    hint:"+1 pt bonus if your seat wind tile is in a pong",
    type:"boolean",
    skip:(ans)=>ans.hand_type==="all_sheung"||Number(ans.pong_wind)===0,
    tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"}]
  },
  { id:"wind_round", cat:"💨 Winds",
    q:"Does a wind pong match the round wind?",
    hint:"+1 pt bonus if the current round wind tile is in a pong",
    type:"boolean",
    skip:(ans)=>ans.hand_type==="all_sheung"||Number(ans.pong_wind)===0,
    tiles:[{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"}]
  },
  { id:"wind_combo", cat:"💨 Winds",
    q:"Wind combination?",
    type:"single",
    skip:(ans)=>ans.hand_type==="all_sheung"||Number(ans.pong_wind)<2,
    opts:[
      { id:"none",   label:"No combo",       emoji:"❌", tiles:[] },
      { id:"little3",label:"Little 3 Winds", sub:"2 pongs + wind pair · +15 pts",       emoji:"💨",
        tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"W"},{suit:"wind",n:"W"}] },
      { id:"big3",   label:"Big 3 Winds",    sub:"3 wind pongs · +30 pts",             emoji:"🌪️",
        tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"W"}] },
      { id:"little4",label:"Little 4 Winds", sub:"3 pongs + wind pair · +60 pts",       emoji:"🌬️",
        tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"N"},{suit:"wind",n:"N"}] },
      { id:"big4",   label:"Big 4 Winds",    sub:"All 4 wind pongs · +80 pts",          emoji:"⚡",
        tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"N"},{suit:"wind",n:"N"},{suit:"wind",n:"N"}] },
    ]
  },

  // ── STEP 10: Concealed pongs + Gongs together ──
  { id:"concealed_pongs", cat:"🔒 Concealed sets",
    q:"How many Concealed Pongs?",
    hint:"Hidden triplets. Count each Gong as one concealed pong here — do not also add it later.",
    type:"number", min:0, max:5,
    skip:(ans)=>ans.hand_type==="all_sheung",
    tiles:[{suit:"back",n:""},{suit:"pin",n:5},{suit:"pin",n:5},{suit:"back",n:""}]
  },
  { id:"open_gongs", cat:"🔒 Concealed sets",
    q:"How many Open Gongs?",
    hint:"4 of same tile, declared face-up · +1 pt each",
    type:"number", min:0, max:4,
    skip:(ans)=>ans.hand_type==="all_sheung",
    tiles:[{suit:"bam",n:7},{suit:"bam",n:7},{suit:"bam",n:7},{suit:"bam",n:7}]
  },
  { id:"concealed_gongs", cat:"🔒 Concealed sets",
    q:"How many Concealed Gongs?",
    hint:"4 of same tile, kept hidden · +2 pts + collect 5 from each player immediately",
    type:"number", min:0, max:4,
    skip:(ans)=>ans.hand_type==="all_sheung",
    tiles:[{suit:"back",n:""},{suit:"man",n:3},{suit:"man",n:3},{suit:"back",n:""}]
  },

  // ── STEP 11: Bonus patterns ──
  { id:"dragon_run", cat:"🐲 Dragon Run",
    q:"Any Dragon Run? (1–9 complete sequence)",
    hint:"Mix and pure can both apply. Tick every run that is in the hand.",
    type:"multi",
    skip:(ans)=>ans.hand_type==="all_pong"||ans.hand_type==="special",
    opts:[
      { id:"mix_exp",  label:"Mixed Dragon — Exposed", sub:"All 3 suits · +5 pts",       emoji:"🐲",
        tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3},{suit:"man",n:4},{suit:"man",n:5},{suit:"man",n:6},{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}] },
      { id:"mix_con",  label:"Mixed Dragon — Concealed",sub:"All 3 suits · +10 pts",     emoji:"🀫",
        tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3},{suit:"man",n:4},{suit:"man",n:5},{suit:"man",n:6},{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}] },
      { id:"pure_exp", label:"Pure Dragon — Exposed",  sub:"Same suit · +15 pts",        emoji:"🔥",
        tiles:[{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3},{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6},{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}] },
      { id:"pure_con", label:"Pure Dragon — Concealed",sub:"Same suit · +20 pts",        emoji:"💎",
        tiles:[{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3},{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6},{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}] },
    ]
  },
  { id:"step_up", cat:"📈 Step Up",
    q:"Step-Up Sheung?",
    hint:"3+ sequences each stepping 1 number higher than the previous. Claim once only.",
    type:"single",
    skip:(ans)=>ans.hand_type==="all_pong"||ans.hand_type==="special",
    opts:[
      { id:"none",     label:"No Step Up", emoji:"❌", tiles:[] },
      { id:"step",     label:"Step Up",    sub:"3 stepping sheungs · +5 pts",       emoji:"📈",
        tiles:[{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4},{suit:"man",n:3},{suit:"man",n:4},{suit:"man",n:5},{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6}] },
      { id:"all_step", label:"All Step Up",sub:"All 5 sheungs step up · +20 pts",  emoji:"🚀",
        tiles:[{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4},{suit:"man",n:3},{suit:"man",n:4},{suit:"man",n:5}] },
    ]
  },
  { id:"brothers", cat:"👫 Brothers / Sisters",
    q:"Brother Sheungs (same suit, same numbers)?",
    hint:"e.g. 123 + 123 in Characters",
    type:"number", min:0, max:4,
    skip:(ans)=>ans.hand_type==="all_pong"||ans.hand_type==="special",
    tiles:[{suit:"man",n:1},{suit:"man",n:2},{suit:"man",n:3},{suit:"man",n:1},{suit:"man",n:2},{suit:"man",n:3}]
  },
  { id:"sisters", cat:"👫 Brothers / Sisters",
    q:"Sister Sheungs (same numbers, different suits)?",
    hint:"Anetum: 2=+3 · 3=+10 · 4=+25 · 5=+40",
    type:"number", min:0, max:5,
    skip:(ans)=>ans.hand_type==="all_pong"||ans.hand_type==="special",
    tiles:[{suit:"pin",n:4},{suit:"pin",n:5},{suit:"pin",n:6},{suit:"man",n:4},{suit:"man",n:5},{suit:"man",n:6}]
  },
  { id:"sister_pongs", cat:"🎲 Sister / Uncle Pongs",
    q:"Sister Pongs (same number, different suits)?",
    type:"number", min:0, max:3,
    skip:(ans)=>ans.hand_type==="all_sheung"||ans.hand_type==="special",
    tiles:[{suit:"man",n:9},{suit:"man",n:9},{suit:"man",n:9},{suit:"pin",n:9},{suit:"pin",n:9},{suit:"pin",n:9}]
  },
  { id:"uncle_pongs", cat:"🎲 Sister / Uncle Pongs",
    q:"Uncle Pongs (neighbours in one suit)?",
    hint:"111+222=2, up to 111…555+66=5+pair",
    type:"number", min:0, max:5,
    skip:(ans)=>ans.hand_type==="all_sheung"||ans.hand_type==="special",
    tiles:[{suit:"bam",n:2},{suit:"bam",n:2},{suit:"bam",n:2},{suit:"bam",n:3},{suit:"bam",n:3},{suit:"bam",n:3}]
  },
  { id:"four_ways", cat:"🔢 Four-in-N",
    q:"Four of the same number used in more than one set?",
    type:"single",
    skip:(ans)=>ans.hand_type==="special",
    opts:[
      { id:"none", label:"No", emoji:"❌", tiles:[] },
      { id:"two",  label:"Four in 2 ways", sub:"+5 pts",  emoji:"2️⃣" },
      { id:"three",label:"Four in 3 ways", sub:"+15 pts", emoji:"3️⃣" },
      { id:"four", label:"Four in 4 ways", sub:"+20 pts", emoji:"4️⃣" },
    ]
  },
  { id:"terminals", cat:"🔢 Terminals",
    q:"Terminal tiles (1s and 9s)?",
    hint:"Simple hand = no 1s/9s and no honours · +5",
    type:"single",
    skip:(ans)=>ans.hand_type==="special",
    opts:[
      { id:"none",          label:"Normal mix",              sub:"No bonus",                         emoji:"—",  tiles:[] },
      { id:"no_term",       label:"No Terminals",            sub:"No 1s or 9s (honours OK) · +5",    emoji:"🚫",
        tiles:[{suit:"man",n:3},{suit:"pin",n:5},{suit:"bam",n:7}] },
      { id:"no_term_no_hon",label:"Simple hand",             sub:"No terminals, no honours · +5",    emoji:"⛔",
        tiles:[{suit:"man",n:4},{suit:"man",n:5},{suit:"man",n:6}] },
      { id:"all_term_hon",  label:"All Terminals + Honours", sub:"+20 pts",                         emoji:"🔢",
        tiles:[{suit:"man",n:1},{suit:"man",n:9},{suit:"wind",n:"E"},{suit:"dragon",n:"G"}] },
      { id:"all_term_pure", label:"All Terminals, No Honours",sub:"+40 pts",                       emoji:"💯",
        tiles:[{suit:"man",n:1},{suit:"man",n:9},{suit:"pin",n:1},{suit:"pin",n:9},{suit:"bam",n:1}] },
    ]
  },
  { id:"term_sets", cat:"🔢 Terminals",
    q:"Terminal pong or sheung sets?",
    hint:"Don't also take Brother points for the same 123+789 pair.",
    type:"single",
    skip:(ans)=>ans.hand_type==="special"||["no_term","no_term_no_hon"].includes(ans.terminals),
    opts:[
      { id:"none",        label:"None",                      emoji:"❌", tiles:[] },
      { id:"pong_pure",   label:"111 + 999 same suit",       sub:"+5",  emoji:"🔢" },
      { id:"pong_mix",    label:"Two terminal pong sets",    sub:"+20", emoji:"🔢" },
      { id:"sheung_pure", label:"123 + 789 same suit",       sub:"+5",  emoji:"〰️" },
      { id:"sheung_2",    label:"Two pure terminal sheungs", sub:"+20", emoji:"〰️" },
    ]
  },
  { id:"nico_extra", cat:"⭐ Special Hand",
    q:"Nico Nico gongs?",
    hint:"Two pairs that make a gong, even if not declared.",
    type:"single",
    skip:(ans)=>ans.special_hand!=="nico",
    opts:[
      { id:"none", label:"No extra gong", emoji:"❌" },
      { id:"one",  label:"1 Gong",        sub:"+10 pts", emoji:"1️⃣" },
      { id:"two",  label:"2 Gongs",       sub:"+25 pts", emoji:"2️⃣" },
    ]
  },
  { id:"orphan_extra", cat:"⭐ Special Hand",
    q:"16 Orphans extras?",
    type:"single",
    skip:(ans)=>ans.special_hand!=="orphan16",
    opts:[
      { id:"none",     label:"None",                         emoji:"❌" },
      { id:"sisters",  label:"Sister sheungs",               sub:"+5",  emoji:"👫" },
      { id:"all19",    label:"1s & 9s in all three suits",   sub:"+10", emoji:"🔢" },
      { id:"both",     label:"Both extras",                  sub:"+15", emoji:"✨" },
    ]
  },
];

function calcDxbScore(raw) {
  const ans = raw.hand_type === "all_sheung"
    ? { ...raw, pong_dragon:0, dragon_combo:"none", pong_wind:0, wind_seat:false, wind_round:false, wind_combo:"none", concealed_pongs:0, open_gongs:0, concealed_gongs:0 }
    : raw.hand_type === "all_pong"
      ? { ...raw, dragon_run:"none", dragon_runs:[], step_up:"none", brothers:0, sisters:0 }
      : raw;
  let pts = 0;
  const breakdown = [];
  const add = (n, label) => { if(n>0){pts+=n; breakdown.push({pts:n,label});} };
  const addEastDealer = () => {
    // +1 when East/dealer wins, or East/dealer discarded the Mahjong tile
    const eastWon = ans._winnerSeat === "E"
      || ans.win_type === "heavenly"
      || ans.win_extra === "heavenly";
    const eastDiscarded = ans._discarderSeat === "E"
      || ans.win_type === "earthly"
      || ans.win_extra === "earthly";
    if (eastWon || eastDiscarded) {
      add(DXB_SCORE.east_dealer, "East Seat / Dealer");
    }
  };

  const closing   = ans.closing   ?? ans["closing.closing"]   ?? false;
  const good_eye  = ans.good_eye  ?? ans["eyes_wait.good_eye"]?? false;
  const wait_type = ans.wait_type ?? ans["eyes_wait.wait_type"]?? "normal";
  const extra     = ans.win_extra;
  const selfDraw  = ans.win_type==="self_pick" || ans.win_type==="self_pick_flower" || extra==="self_pick_flower";
  const fcEarly = Number(ans.flower_count||0);
  if(fcEarly===7){
    add(DXB_SCORE.seven_flowers_by_round[ans._roundWind] ?? DXB_SCORE.seven_flowers, "7 Flowers — instant win");
    addEastDealer();
    return {pts,breakdown};
  }
  if(fcEarly===8){
    add(DXB_SCORE.eight_flowers,"8 Flowers — instant win");
    addEastDealer();
    return {pts,breakdown};
  }

  add(DXB_SCORE.mahjong, "Mahjong/Winning");
  if(closing && ans.special_hand!=="nico" && ans.special_hand!=="orphan13" && ans.special_hand!=="orphan16") {
    add(DXB_SCORE.closing, "Closing/Calling");
  }

  if(ans.win_type==="heavenly" || extra==="heavenly") {
    add(DXB_SCORE.heavenly,"Heavenly Hand");
    addEastDealer();
    return {pts,breakdown};
  }
  if(ans.win_type==="earthly" || extra==="earthly") {
    add(DXB_SCORE.earthly,"Earthly Hand");
    addEastDealer();
    return {pts,breakdown};
  }

  if(ans.win_type==="self_pick" || ans.win_type==="self_pick_flower") add(DXB_SCORE.self_pick,"Self Pick");
  if(ans.win_type==="self_pick_flower" || extra==="self_pick_flower") add(DXB_SCORE.self_pick_flower_wall,"Self Pick from Flower Wall");
  if(ans.win_type==="seabed" || extra==="seabed") add(DXB_SCORE.seabed,"Seabed — last tile from wall");
  if(ans.win_type==="within_7" || extra==="within_7") add(DXB_SCORE.win_within_7,"Win within 7 tiles");
  if(ans.win_type==="within_4" || extra==="within_4") add(DXB_SCORE.win_within_4,"Human Hand — within 4 tiles");
  if(extra==="rob_gong") add(DXB_SCORE.rob_gong,"Robbed a Gong");

  if(ans.exposed==="fully_concealed"){
    if(selfDraw) add(DXB_SCORE.concealed_self_pick,"Concealed Hand — Self Pick");
    else add(DXB_SCORE.concealed_discard,"Concealed Hand — Discard");
  }
  if(ans.exposed==="fully_exposed"){
    if(selfDraw) add(DXB_SCORE.fully_exposed_self_pick,"Fully Exposed — Self Pick");
    else add(DXB_SCORE.fully_exposed_discard,"Fully Exposed — Discard");
  }

  const fc = Number(ans.flower_count||0);
  if(fc>0){ add(fc,"Flowers (×"+fc+")"); }
  if(fc>0&&Number(ans.seat_flowers||0)>0) add(Number(ans.seat_flowers),"Seat flower bonus");
  if(ans.bouquet==="mixed") add(DXB_SCORE.mixed_bouquet,"Mixed Bouquet");
  if(ans.bouquet==="pure") add(DXB_SCORE.pure_bouquet,"Pure Bouquet");
  if(ans.bouquet==="both"){ add(DXB_SCORE.mixed_bouquet,"Mixed Bouquet"); add(DXB_SCORE.pure_bouquet,"Pure Bouquet"); }

  const hasHonours = dxbHasHonours(ans);
  const allSheungClean = ans.hand_type==="all_sheung" && fc===0 && !hasHonours;
  if(!allSheungClean){
    if(fc===0 && !hasHonours) add(DXB_SCORE.no_flowers_no_honours,"No Flowers and No Honours");
    else {
      if(fc===0) add(DXB_SCORE.no_flowers,"No Flowers");
      if(!hasHonours) add(DXB_SCORE.no_honours,"No Honour tiles");
    }
  }

  if(good_eye===true) add(DXB_SCORE.good_eye,"Good Eyes (2, 5 or 8 pair)");
  if(wait_type==="single") add(DXB_SCORE.true_single_wait,"True Single Wait");
  if(wait_type==="false") add(DXB_SCORE.false_single_wait,"False Single Wait");
  if(wait_type==="pairs") add(DXB_SCORE.calling_by_pairs,"Calling by Pairs");

  if(ans.suit_type==="pure") add(DXB_SCORE.pure_suit,"Pure Suit (one suit only)");
  else if(ans.suit_type==="semi_pure") add(DXB_SCORE.semi_pure,"Semi Pure (one suit + honours)");
  else if(ans.suit_type==="two_suit_clean") add(DXB_SCORE.two_suit_no_honour_no_flower,"Two Suits, No Honours/Flowers");
  else if(ans.suit_type==="two_suit") add(DXB_SCORE.two_suit,"Two Suits (no honours)");
  else if(ans.suit_type==="all_five") add(DXB_SCORE.all_five_suits,"All 5 Suits");
  else if(ans.suit_type==="pure_honor") add(DXB_SCORE.pure_honor,"Pure Honour");

  if(ans.hand_type==="all_sheung"){
    if(allSheungClean) add(DXB_SCORE.all_sheung_no_honours_no_flowers,"All Sheung — No Honours/Flowers");
    else add(DXB_SCORE.all_sheung,"All Sheung");
  }

  if(ans.step_up==="step") add(DXB_SCORE.step_up,"Step Up");
  if(ans.step_up==="all_step") add(DXB_SCORE.all_step_up,"All Step Up");

  const runs = dxbDragonRuns(ans);
  if(runs.includes("mix_exp")) add(DXB_SCORE.mix_dragon_exposed,"Mixed Dragon Run — Exposed");
  if(runs.includes("mix_con")) add(DXB_SCORE.mix_dragon_concealed,"Mixed Dragon Run — Concealed");
  if(runs.includes("pure_exp")) add(DXB_SCORE.pure_dragon_exposed,"Pure Dragon Run — Exposed");
  if(runs.includes("pure_con")) add(DXB_SCORE.pure_dragon_concealed,"Pure Dragon Run — Concealed");

  const br = Number(ans.brothers||0);
  if(br===2) add(DXB_SCORE.brother_2,"2 Brother Sheungs");
  if(br===3) add(DXB_SCORE.brother_3,"3 Brother Sheungs");
  if(br>=4) add(DXB_SCORE.brother_4,"4 Brother Sheungs");
  const sr = Number(ans.sisters||0);
  if(sr===2) add(DXB_SCORE.sister_2,"2 Sister Sheungs");
  if(sr===3) add(DXB_SCORE.sister_3,"3 Sister Sheungs");
  if(sr===4) add(DXB_SCORE.sister_4,"4 Sister Sheungs");
  if(sr>=5) add(DXB_SCORE.sister_5,"5 Sister Sheungs");

  if(ans.hand_type==="all_pong") add(DXB_SCORE.all_pong,"All Pong Hand");

  const pd = Number(ans.pong_dragon||0);
  if(pd>0) add(pd*DXB_SCORE.pong_dragon, `Dragon Pong ×${pd}`);
  if(ans.dragon_combo==="little") add(DXB_SCORE.little_dragon,"Little Dragons");
  if(ans.dragon_combo==="big") add(DXB_SCORE.big_dragon,"Big Dragons");

  const pw = Number(ans.pong_wind||0);
  if(pw>0) add(pw*DXB_SCORE.pong_wind, `Wind Pong ×${pw}`);
  if(ans.wind_seat) add(DXB_SCORE.pong_wind_seat,"Wind of Seat bonus");
  if(ans.wind_round) add(DXB_SCORE.pong_wind_round,"Wind of Round bonus");
  if(ans.wind_combo==="little3") add(DXB_SCORE.little_3_winds,"Little 3 Winds");
  if(ans.wind_combo==="big3") add(DXB_SCORE.big_3_winds,"Big 3 Winds");
  if(ans.wind_combo==="little4") add(DXB_SCORE.little_4_winds,"Little 4 Winds");
  if(ans.wind_combo==="big4") add(DXB_SCORE.big_4_winds,"Big 4 Winds");

  const sp = Number(ans.sister_pongs||0);
  if(sp===2) add(DXB_SCORE.sister_pong_2,"2 Sister Pongs");
  if(sp>=3) add(DXB_SCORE.sister_pong_3,"3 Sister Pongs");
  const up = Number(ans.uncle_pongs||0);
  if(up===2) add(DXB_SCORE.uncle_pong_2,"Uncle Pongs ×2");
  if(up===3) add(DXB_SCORE.uncle_pong_3,"Uncle Pongs ×3");
  if(up===4) add(DXB_SCORE.uncle_pong_4,"Uncle Pongs ×4");
  if(up>=5) add(ans.hand_type==="all_pong" ? DXB_SCORE.uncle_pong_6 : DXB_SCORE.uncle_pong_5, up>=5 && ans.hand_type==="all_pong" ? "Uncle Pongs 111–555 + 66" : "Uncle Pongs ×5");

  const og=Number(ans.open_gongs||0), cg=Number(ans.concealed_gongs||0);
  const cp = Number(ans.concealed_pongs||0);
  if(cp===2) add(DXB_SCORE.concealed_pong_2,"2 Concealed Pongs");
  if(cp===3) add(DXB_SCORE.concealed_pong_3,"3 Concealed Pongs");
  if(cp===4) add(DXB_SCORE.concealed_pong_4,"4 Concealed Pongs");
  if(cp===5){
    if(selfDraw && og===0 && cg===0) add(DXB_SCORE.concealed_pong_5_self_no_gong,"5 Concealed Pongs — Self Draw, No Gong");
    else add(DXB_SCORE.concealed_pong_5,"5 Concealed Pongs");
  }

  if(og>0) add(og*DXB_SCORE.open_gong,`Open Gong ×${og}`);
  if(cg>0) add(cg*DXB_SCORE.concealed_gong,`Concealed Gong ×${cg} (+5 pts each from others)`);

  if(ans.four_ways==="two") add(DXB_SCORE.four_in_2,"Four in 2 Ways");
  if(ans.four_ways==="three") add(DXB_SCORE.four_in_3,"Four in 3 Ways");
  if(ans.four_ways==="four") add(DXB_SCORE.four_in_4,"Four in 4 Ways");

  if(ans.terminals==="no_term") add(DXB_SCORE.no_terminals,"No Terminal tiles");
  if(ans.terminals==="no_term_no_hon") add(DXB_SCORE.no_terminals_no_honours,"Simple hand — No Terminals, No Honours");
  if(ans.terminals==="all_term_hon") add(DXB_SCORE.all_terminals_with_honours,"All Terminals with Honours");
  if(ans.terminals==="all_term_pure") add(DXB_SCORE.all_terminals_no_honours,"All Terminals, No Honours");
  if(ans.term_sets==="pong_pure") add(DXB_SCORE.terminal_pong_pure,"Terminal Pong 111+999");
  if(ans.term_sets==="pong_mix") add(DXB_SCORE.terminal_pong_mix_2,"Two Terminal Pong sets");
  if(ans.term_sets==="sheung_pure") add(DXB_SCORE.terminal_sheung_pure,"Terminal Sheung 123+789");
  if(ans.term_sets==="sheung_2") add(DXB_SCORE.terminal_sheung_mix_2,"Two Terminal Sheung sets");

  if(ans.special_hand==="nico"){
    add(DXB_SCORE.nico_nico,"Nico Nico Hand");
    if(ans.nico_extra==="one") add(DXB_SCORE.nico_nico_1gong,"Nico Nico + 1 Gong");
    if(ans.nico_extra==="two") add(DXB_SCORE.nico_nico_2gong,"Nico Nico + 2 Gongs");
  }
  if(ans.special_hand==="orphan13") add(DXB_SCORE.orphan_13,"13 Orphans");
  if(ans.special_hand==="orphan16"){
    add(DXB_SCORE.orphan_16,"16 Orphans");
    if(ans.orphan_extra==="sisters" || ans.orphan_extra==="both") add(DXB_SCORE.orphan_16_sisters,"16 Orphans sister sheungs");
    if(ans.orphan_extra==="all19" || ans.orphan_extra==="both") add(DXB_SCORE.orphan_16_19,"16 Orphans 1s & 9s in all suits");
  }
  if(ans.special_hand==="jade") add(DXB_SCORE.jade,"Jade Hand");
  if(ans.special_hand==="ruby") add(DXB_SCORE.ruby,"Ruby Hand");
  if(ans.special_hand==="diamond") add(DXB_SCORE.diamond,"Diamond Hand");
  if(ans.special_hand==="chicken") add(DXB_SCORE.chicken,"Chicken Hand");

  addEastDealer();
  return {pts, breakdown};
}

// ─── DUBAI SCORING WIZARD COMPONENT ──────────────────────────────────────────

function DxbWizard({ accentColor, accent, onDone, prefilled = {}, aiResult = null }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(prefilled);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);
  // For dual_bool / dual_choice — track partial answers
  const [dualState, setDualState] = useState({});

  const AI_AUTO_SKIP = aiResult && aiResult.confidence === "high" ? Object.keys(prefilled) : [];

  const activeQs = DXB_QUESTIONS.filter(q => {
    if (q.skip && q.skip(answers)) return false;
    if (AI_AUTO_SKIP.includes(q.id)) return false;
    return true;
  });
  const current = activeQs[step];

  const sanitizeHandAnswers = (ans) => {
    const next = { ...ans };
    if (next.hand_type === "all_sheung") {
      next.pong_dragon = 0;
      next.dragon_combo = "none";
      next.pong_wind = 0;
      next.wind_seat = false;
      next.wind_round = false;
      next.wind_combo = "none";
      next.concealed_pongs = 0;
      next.open_gongs = 0;
      next.concealed_gongs = 0;
    }
    if (next.hand_type === "all_pong") {
      next.dragon_run = "none";
      next.dragon_runs = [];
      next.step_up = "none";
      next.brothers = 0;
      next.sisters = 0;
    }
    return next;
  };

  const commitAnswer = (id, val) => {
    let newAns = { ...answers, [id]: val };
    if (id === "win_extra" && (val === "heavenly" || val === "earthly")) newAns.win_type = val;
    if (id === "hand_type") newAns = sanitizeHandAnswers(newAns);
    setAnswers(newAns);
    setDualState({});
    if (step + 1 >= activeQs.length) {
      const r = calcDxbScore(newAns);
      setResult(r); setDone(true);
    } else {
      setStep(s => s + 1);
    }
  };

  const reset = () => { setStep(0); setAnswers(prefilled); setDone(false); setResult(null); setDualState({}); };

  // ── DONE SCREEN ──
  if (done && result) {
    return (
      <div>
        <div style={{background:`${accentColor}18`,border:`1.5px solid ${accentColor}55`,borderRadius:16,padding:20,marginBottom:16,textAlign:"center"}}>
          <div style={{fontSize:11,color:accentColor,letterSpacing:1.5,textTransform:"uppercase",marginBottom:8}}>✓ Score calculated</div>
          <div style={{fontSize:64,fontWeight:900,color:accent,lineHeight:1}}>{result.pts}</div>
          <div style={{fontSize:14,color:"var(--mj-muted)",marginTop:6}}>points total</div>
        </div>
        <div style={{background:"#FFFFFF",borderRadius:12,border:"0.5px solid var(--mj-line)",padding:14,marginBottom:16}}>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>Breakdown</div>
          {result.breakdown.map((b,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:"0.5px solid var(--mj-line)"}}>
              <span style={{fontSize:13,color:"var(--mj-muted)"}}>{b.label}</span>
              <span style={{fontSize:14,fontWeight:700,color:accent}}>+{b.pts}</span>
            </div>
          ))}
          <div style={{display:"flex",justifyContent:"space-between",padding:"10px 0 0",marginTop:4}}>
            <span style={{fontSize:14,fontWeight:700,color:"var(--mj-ink)"}}>TOTAL</span>
            <span style={{fontSize:22,fontWeight:900,color:accent}}>{result.pts} pts</span>
          </div>
        </div>
        <div style={{fontSize:12,color:`${accentColor}99`,background:`${accentColor}10`,borderRadius:10,padding:"10px 14px",marginBottom:12,lineHeight:1.6}}>
          Tap below to go to Players and calculate who pays what.
        </div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={reset} style={{flex:1,padding:11,background:"none",border:`0.5px solid ${accentColor}50`,borderRadius:10,color:accent,fontSize:13,fontWeight:600,cursor:"pointer"}}>New hand</button>
          <button onClick={()=>{ if(onDone) onDone(result.pts); }}
            style={{flex:2,padding:11,background:accentColor,border:"none",borderRadius:10,color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:"pointer"}}>
            Calculate who pays →
          </button>
        </div>
      </div>
    );
  }

  if (!current) return null;
  const progress = Math.round(((step) / activeQs.length) * 100);
  const isAI = prefilled[current.id] !== undefined;

  // Mini tile strip for question context
  const QuestionTiles = ({tiles=[]}) => {
    if(!tiles||tiles.length===0) return null;
    return (
      <div style={{display:"flex",gap:3,flexWrap:"wrap",margin:"8px 0 4px"}}>
        {tiles.slice(0,8).map((t,i)=><Tile key={i} suit={t.suit} n={t.n} size={30}/>)}
      </div>
    );
  };

  return (
    <div>
      {/* Progress bar */}
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
        <div style={{flex:1,height:5,background:"var(--mj-line)",borderRadius:3,overflow:"hidden"}}>
          <div style={{width:`${progress}%`,height:"100%",background:accentColor,borderRadius:3,transition:"width 0.25s"}}/>
        </div>
        <span style={{fontSize:11,color:"var(--mj-muted)",whiteSpace:"nowrap"}}>{step+1}/{activeQs.length}</span>
      </div>

      {/* Category badge */}
      {current.cat && (
        <div style={{fontSize:12,fontWeight:700,color:accentColor,background:`${accentColor}15`,
          borderRadius:20,padding:"4px 12px",display:"inline-block",marginBottom:10}}>
          {current.cat}
        </div>
      )}

      {/* Question + AI badge */}
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:4}}>
        <div style={{fontSize:17,fontWeight:700,color:"var(--mj-ink)"}}>{current.q}</div>
        {isAI && <div style={{flexShrink:0,fontSize:10,fontWeight:700,color:accentColor,
          background:`${accentColor}18`,border:`0.5px solid ${accentColor}40`,
          borderRadius:10,padding:"2px 8px",marginTop:2}}>🤖 AI</div>}
      </div>

      {/* Hint */}
      {current.hint && (
        <div style={{fontSize:12,color:"var(--mj-muted)",marginBottom:8,lineHeight:1.5}}>{current.hint}</div>
      )}

      {/* Question tiles */}
      <QuestionTiles tiles={current.tiles}/>

      {/* Back button */}
      {step > 0 && (
        <button onClick={()=>{ setStep(s=>s-1); setDualState({}); }}
          style={{background:"none",border:"none",color:"var(--mj-muted)",fontSize:12,
            cursor:"pointer",padding:"6px 0 12px",display:"block"}}>← Back</button>
      )}

      {/* ── MULTI SELECT ── */}
      {current.type === "multi" && (() => {
        const picked = Array.isArray(dualState[current.id])
          ? dualState[current.id]
          : (Array.isArray(answers[current.id]) ? answers[current.id] : []);
        const toggle = (optId) => {
          setDualState(s => {
            const cur = Array.isArray(s[current.id]) ? s[current.id] : picked;
            return { ...s, [current.id]: cur.includes(optId) ? cur.filter(x => x !== optId) : [...cur, optId] };
          });
        };
        return (
          <div style={{marginTop:8}}>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {current.opts.filter(opt => !opt.hide || !opt.hide(answers)).map(opt => {
                const on = picked.includes(opt.id);
                return (
                  <button key={opt.id} type="button" onClick={()=>toggle(opt.id)}
                    style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px 14px",
                      background:on?`${accentColor}18`:"#FFFFFF",
                      border:`1px solid ${on?accentColor:"var(--mj-line)"}`,
                      borderRadius:12,cursor:"pointer",textAlign:"left",width:"100%"}}>
                    <span style={{fontSize:24,flexShrink:0}}>{opt.emoji}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:14,fontWeight:on?700:500,color:"var(--mj-ink)"}}>{opt.label}</div>
                      {opt.sub && <div style={{fontSize:11,color:"var(--mj-muted)",marginTop:2}}>{opt.sub}</div>}
                      {opt.tiles && opt.tiles.length > 0 && (
                        <div style={{display:"flex",gap:2,marginTop:6,flexWrap:"wrap"}}>
                          {opt.tiles.slice(0,9).map((t,i)=><Tile key={i} suit={t.suit} n={t.n} size={26}/>)}
                        </div>
                      )}
                    </div>
                    <span style={{fontSize:16,color:on?accentColor:"var(--mj-muted)"}}>{on?"✓":""}</span>
                  </button>
                );
              })}
            </div>
            <button onClick={()=>commitAnswer(current.id, picked)}
              style={{width:"100%",padding:12,background:accentColor,border:"none",borderRadius:10,
                color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:"pointer",marginTop:12}}>
              {picked.length ? `Next · ${picked.length} selected` : "None of these →"}
            </button>
          </div>
        );
      })()}

      {/* ── SINGLE SELECT ── */}
      {current.type === "single" && (
        <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
          {current.opts.filter(opt => !opt.hide || !opt.hide(answers)).map(opt => {
            const isPre = prefilled[current.id] === opt.id;
            return (
              <button key={opt.id} onClick={()=>commitAnswer(current.id, opt.id)}
                style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px 14px",
                  background:isPre?`${accentColor}18`:"#FFFFFF",
                  border:`1px solid ${isPre?accentColor:"var(--mj-line)"}`,
                  borderRadius:12,cursor:"pointer",textAlign:"left",width:"100%"}}>
                <span style={{fontSize:24,flexShrink:0,marginTop:1}}>{opt.emoji}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,color:isPre?"var(--mj-ink)":"var(--mj-ink)",fontWeight:isPre?700:500}}>
                    {opt.label}
                    {isPre&&<span style={{fontSize:10,color:accentColor,fontWeight:700,marginLeft:6}}>🤖</span>}
                  </div>
                  {opt.sub && <div style={{fontSize:11,color:"var(--mj-muted)",marginTop:2}}>{opt.sub}</div>}
                  {/* Tile preview */}
                  {opt.tiles && opt.tiles.length > 0 && (
                    <div style={{display:"flex",gap:2,marginTop:6,flexWrap:"wrap"}}>
                      {opt.tiles.slice(0,9).map((t,i)=><Tile key={i} suit={t.suit} n={t.n} size={26}/>)}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ── BOOLEAN ── */}
      {current.type === "boolean" && (
        <div style={{display:"flex",gap:10,marginTop:8}}>
          {[{id:true,label:"Yes",emoji:"✅"},{id:false,label:"No",emoji:"❌"}].map(opt => {
            const isPre = prefilled[current.id] === opt.id;
            return (
              <button key={String(opt.id)} onClick={()=>commitAnswer(current.id, opt.id)}
                style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:8,
                  padding:"20px 12px",
                  background:isPre?`${accentColor}18`:"#FFFFFF",
                  border:`1px solid ${isPre?accentColor:"var(--mj-line)"}`,
                  borderRadius:12,cursor:"pointer"}}>
                <span style={{fontSize:30}}>{opt.emoji}</span>
                <span style={{fontSize:15,color:isPre?"var(--mj-ink)":"var(--mj-ink)",fontWeight:600}}>{opt.label}</span>
                {isPre&&<span style={{fontSize:10,color:accentColor,fontWeight:700}}>🤖 AI</span>}
              </button>
            );
          })}
        </div>
      )}

      {/* ── NUMBER ── */}
      {current.type === "number" && (
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:8}}>
          {Array.from({length:(current.max-current.min+1)},(_,i)=>i+current.min).map(n => {
            const isPre = prefilled[current.id] === n;
            return (
              <button key={n} onClick={()=>commitAnswer(current.id, n)}
                style={{width:54,height:54,
                  background:isPre?`${accentColor}25`:"#FFFFFF",
                  border:`1px solid ${isPre?accentColor:"var(--mj-line)"}`,
                  borderRadius:12,cursor:"pointer",
                  fontSize:20,fontWeight:700,
                  color:isPre?accentColor:"var(--mj-ink)",position:"relative"}}>
                {n}
                {isPre&&<div style={{position:"absolute",top:-3,right:-3,width:9,height:9,borderRadius:"50%",background:accentColor}}/>}
              </button>
            );
          })}
        </div>
      )}

      {/* ── DUAL BOOL — two yes/no toggles on one screen ── */}
      {current.type === "dual_bool" && (() => {
        const visibleFields = current.fields.filter(f => !(f.id==="east" && typeof answers.east === "boolean"));
        return (
        <div style={{marginTop:8}}>
          {visibleFields.map(f => (
            <div key={f.id} style={{background:"#FFFFFF",borderRadius:12,padding:"12px 14px",marginBottom:8,
              border:"0.5px solid var(--mj-line)"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:18}}>{f.emoji}</span>
                    <span style={{fontSize:14,fontWeight:600,color:"var(--mj-ink)"}}>{f.label}</span>
                  </div>
                  {f.sub&&<div style={{fontSize:11,color:"var(--mj-muted)",marginTop:2,marginLeft:24}}>{f.sub}</div>}
                </div>
                <div style={{display:"flex",gap:6,flexShrink:0}}>
                  {[{v:true,l:"Yes"},{v:false,l:"No"}].map(opt=>(
                    <button key={String(opt.v)} onClick={()=>setDualState(s=>({...s,[f.id]:opt.v}))}
                      style={{padding:"6px 12px",borderRadius:8,
                        background:dualState[f.id]===opt.v?`${accentColor}25`:"#F4F0E8",
                        border:`1px solid ${dualState[f.id]===opt.v?accentColor:"var(--mj-line)"}`,
                        color:dualState[f.id]===opt.v?accentColor:"var(--mj-muted)",
                        fontSize:13,fontWeight:600,cursor:"pointer"}}>
                      {opt.l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {visibleFields.every(f=>dualState[f.id]!==undefined) && (
            <button onClick={()=>{
              const merged = {...answers};
              visibleFields.forEach(f=>{ merged[f.id]=dualState[f.id]; });
              setAnswers(merged);
              setDualState({});
              if(step+1>=activeQs.length){ setResult(calcDxbScore(merged)); setDone(true); }
              else setStep(s=>s+1);
            }} style={{width:"100%",padding:12,background:accentColor,border:"none",borderRadius:10,
              color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:"pointer",marginTop:4}}>
              Next →
            </button>
          )}
        </div>
        );
      })()}

      {/* ── DUAL CHOICE — one bool + one select on one screen ── */}
      {current.type === "dual_choice" && (
        <div style={{marginTop:8}}>
          {current.fields.map(f => (
            <div key={f.id} style={{background:"#FFFFFF",borderRadius:12,padding:"12px 14px",marginBottom:8,
              border:"0.5px solid var(--mj-line)"}}>
              <div style={{fontSize:13,fontWeight:600,color:"var(--mj-ink)",marginBottom:6,display:"flex",alignItems:"center",gap:6}}>
                <span style={{fontSize:16}}>{f.emoji}</span>{f.label}
              </div>
              {f.type==="bool" && (
                <div>
                  {f.tiles && f.tiles.length>0 && (
                    <div style={{display:"flex",gap:3,marginBottom:8}}>
                      {f.tiles.map((t,i)=><Tile key={i} suit={t.suit} n={t.n} size={28}/>)}
                    </div>
                  )}
                  <div style={{display:"flex",gap:6}}>
                    {[{v:true,l:"Yes ✅"},{v:false,l:"No ❌"}].map(opt=>(
                      <button key={String(opt.v)} onClick={()=>setDualState(s=>({...s,[f.id]:opt.v}))}
                        style={{flex:1,padding:"8px",borderRadius:8,
                          background:dualState[f.id]===opt.v?`${accentColor}25`:"#F4F0E8",
                          border:`1px solid ${dualState[f.id]===opt.v?accentColor:"var(--mj-line)"}`,
                          color:dualState[f.id]===opt.v?accentColor:"var(--mj-muted)",
                          fontSize:13,fontWeight:600,cursor:"pointer"}}>
                        {opt.l}
                      </button>
                    ))}
                  </div>
                  {f.sub&&<div style={{fontSize:11,color:"var(--mj-muted)",marginTop:4}}>{f.sub}</div>}
                </div>
              )}
              {f.type==="select" && (
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {f.opts.map(opt=>(
                    <button key={opt.id} onClick={()=>setDualState(s=>({...s,[f.id]:opt.id}))}
                      style={{padding:"6px 12px",borderRadius:8,
                        background:dualState[f.id]===opt.id?`${accentColor}25`:"#F4F0E8",
                        border:`1px solid ${dualState[f.id]===opt.id?accentColor:"var(--mj-line)"}`,
                        cursor:"pointer",textAlign:"left"}}>
                      <div style={{fontSize:12,fontWeight:600,color:dualState[f.id]===opt.id?accentColor:"var(--mj-muted)"}}>{opt.emoji} {opt.label}</div>
                      {opt.sub&&<div style={{fontSize:10,color:"var(--mj-muted)",marginTop:1}}>{opt.sub}</div>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {current.fields.every(f=>dualState[f.id]!==undefined) && (
            <button onClick={()=>{
              const merged = {...answers};
              current.fields.forEach(f=>{ merged[f.id]=dualState[f.id]; });
              setAnswers(merged);
              setDualState({});
              if(step+1>=activeQs.length){ setResult(calcDxbScore(merged)); setDone(true); }
              else setStep(s=>s+1);
            }} style={{width:"100%",padding:12,background:accentColor,border:"none",borderRadius:10,
              color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:"pointer",marginTop:4}}>
              Next →
            </button>
          )}
        </div>
      )}

    </div>
  );
}


// ─── AI VISION — calls secure Netlify proxy (API key never exposed to browser) ──

async function analyseHandPhoto(base64Image) {
  // Netlify functions are always at /.netlify/functions/<name>
  const response = await fetch("/.netlify/functions/analyse", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: base64Image }),
  });

  if (!response.ok) {
    let errMsg = `Server error ${response.status}`;
    try {
      const errData = await response.json();
      errMsg = errData.error || errMsg;
    } catch {}
    throw new Error(errMsg);
  }

  return await response.json();
}

// Convert video frame to base64 JPEG — crops to the visible preview, large enough for vision
function captureFrameAsBase64(videoEl) {
  if (!videoEl || videoEl.readyState < 2) {
    throw new Error("Camera is not ready yet. Wait a moment and try again.");
  }
  const vw = videoEl.videoWidth || 0;
  const vh = videoEl.videoHeight || 0;
  if (vw < 16 || vh < 16) {
    throw new Error("Camera has not started. Try again.");
  }

  const displayW = videoEl.offsetWidth || 375;
  const displayH = 220;
  const cover = Math.max(displayW / vw, displayH / vh);
  const srcW = displayW / cover;
  const srcH = displayH / cover;
  const srcX = (vw - srcW) / 2;
  const srcY = (vh - srcH) / 2;

  const longSide = 960;
  const outScale = longSide / Math.max(srcW, srcH);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(Math.round(srcW * outScale), 320);
  canvas.height = Math.max(Math.round(srcH * outScale), 240);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(videoEl, srcX, srcY, srcW, srcH, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
  const b64 = (dataUrl.split(",")[1] || "").replace(/\s/g, "");
  if (b64.length < 800) throw new Error("Could not capture a clear photo. Try again.");
  return b64;
}

// ─── DUBAI SCORING CAMERA TAB ─────────────────────────────────────────────────

function DxbCameraTab({ game, onScore, players = [], roundWind = "E", onTableAction, heldDiscard = null }) {
  const [mode, setMode] = useState("home");
  const [cameraActive, setCameraActive] = useState(false);
  const [analysing, setAnalysing] = useState(false);
  const [analysisDone, setAnalysisDone] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [prefilledAnswers, setPrefilledAnswers] = useState({});
  const [capturedThumb, setCapturedThumb] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);
  const [selectedWinners, setSelectedWinners] = useState([]);
  const [selectedWinType, setSelectedWinType] = useState(heldDiscard ? "discard" : null);
  const [selectedDiscarder, setSelectedDiscarder] = useState(heldDiscard?.discarderId ?? null);
  const [winnerScores, setWinnerScores] = useState({});
  const [scoringIdx, setScoringIdx] = useState(0);
  const [manualPts, setManualPts] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const selectedWinner = selectedWinners[scoringIdx] ?? selectedWinners[0] ?? null;

  useEffect(() => {
    if (!heldDiscard) return;
    setSelectedWinType("discard");
    setSelectedDiscarder(heldDiscard.discarderId);
    setSelectedWinners([]);
    setScoringIdx(0);
    setWinnerScores({});
    setMode("home");
  }, [heldDiscard]);

  const finishScore = (score) => {
    const ids = selectedWinners.length ? selectedWinners : (selectedWinner ? [selectedWinner] : []);
    if (!ids.length) {
      if (onScore) onScore(score, { winnerId: null, winType: selectedWinType, discarderId: selectedDiscarder });
      return;
    }
    if (ids.length > 1) {
      const nextScores = { ...winnerScores, [ids[scoringIdx]]: score };
      if (scoringIdx + 1 < ids.length) {
        setWinnerScores(nextScores);
        setScoringIdx(i => i + 1);
        setManualPts("");
        setPrefilledAnswers({});
        setAiResult(null);
        setMode("home");
        return;
      }
      if (onScore) onScore(score, {
        winnerId: ids[0],
        winnerIds: ids,
        scoresByWinner: nextScores,
        winType: selectedWinType,
        discarderId: selectedDiscarder,
      });
      return;
    }
    if (onScore) onScore(score, {
      winnerId: ids[0],
      winnerIds: ids,
      scoresByWinner: { [ids[0]]: score },
      winType: selectedWinType,
      discarderId: selectedDiscarder,
    });
  };

  // Merge AI prefill with wind-aware answers for selected winner
  const buildWindPrefill = (base, winnerId) => {
    const withWin = {
      ...base,
      ...(selectedWinType ? { win_type: selectedWinType, _sheetWinType: true } : {}),
    };
    const winner = players.find(p => p.id === winnerId);
    const discarder = selectedWinType === "discard" && selectedDiscarder
      ? players.find(p => p.id === selectedDiscarder)
      : null;
    if (!winner) return withWin;
    return {
      ...withWin,
      _winnerName: winner.name,
      _winnerSeat: winner.windId,
      _roundWind: roundWind,
      // Used by calcDxbScore for East Seat / Dealer +1
      ...(discarder ? { _discarderSeat: discarder.windId } : {}),
    };
  };

  const startCamera = async () => {
    setAnalysisError(null);
    setCameraActive(false);

    // iOS Safari requires explicit permission check and simple constraints
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setAnalysisError("Camera not supported on this browser. Please use Safari on iPhone.");
      return;
    }

    try {
      // Stop any existing stream first
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
        streamRef.current = null;
      }

      // Simple constraints work best on iOS Safari
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      streamRef.current = stream;
      setCameraActive(true);
      // srcObject assigned via useEffect once video element mounts
    } catch (err) {
      const msg = err.name === "NotAllowedError"
        ? "Camera permission denied. Go to Settings → Safari → Camera and set to Allow."
        : err.name === "NotFoundError"
        ? "No camera found on this device."
        : `Camera error: ${err.message}`;
      setAnalysisError(msg);
    }
  };

  // Assign stream to video element as soon as both are ready
  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      // iOS Safari needs explicit play() call
      videoRef.current.play().catch(() => {});
    }
  }, [cameraActive]);

  const stopCamera = () => {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    setCameraActive(false);
  };

  const takePhotoAndAnalyse = async () => {
    if (!videoRef.current) return;

    let b64;
    try {
      b64 = captureFrameAsBase64(videoRef.current);
    } catch (err) {
      setAnalysisError(err.message || "Could not capture the photo.");
      return;
    }

    const thumb = "data:image/jpeg;base64," + b64;
    setCapturedThumb(thumb);
    stopCamera();
    setAnalysing(true);
    setMode("analysing");

    try {
      const result = await analyseHandPhoto(b64);
      setAiResult(result);

      // Map AI result → wizard pre-filled answers
      const prefill = {};
      if (result.flower_count !== undefined) prefill.flower_count = result.flower_count;
      if (result.flower_count === 0) prefill.seat_flowers = 0;
      if (result.suit_type) prefill.suit_type = result.suit_type;
      if (result.hand_type) prefill.hand_type = result.hand_type;
      if (result.pong_dragon !== undefined) prefill.pong_dragon = result.pong_dragon;
      if (result.pong_wind !== undefined) prefill.pong_wind = result.pong_wind;
      if (result.open_gongs !== undefined) prefill.open_gongs = result.open_gongs;
      if (result.concealed_gongs !== undefined) prefill.concealed_gongs = result.concealed_gongs;
      if (result.concealed_pongs !== undefined) prefill.concealed_pongs = result.concealed_pongs;
      if (result.good_eye !== undefined) prefill.good_eye = result.good_eye;
      if (result.dragon_run) prefill.dragon_run = result.dragon_run;
      if (result.step_up) prefill.step_up = result.step_up;
      if (result.terminals) prefill.terminals = result.terminals;
      if (result.dragon_combo) prefill.dragon_combo = result.dragon_combo;
      if (result.wind_combo) prefill.wind_combo = result.wind_combo;
      if (result.special_hand && result.special_hand !== "none") {
        prefill.special_hand = result.special_hand;
        prefill.hand_type = "special";
      }

      setPrefilledAnswers(prefill);
      setAnalysisDone(true);
      setMode("review");
    } catch (err) {
      // Show the actual error — don't silently reset
      const msg = err.message || "Analysis failed";
      setAnalysisError(
        msg.includes("API key not configured")
          ? "⚠️ API key not set up yet — see setup instructions below."
          : msg.includes("401") || msg.includes("403")
          ? "⚠️ Invalid API key. Check your Netlify environment variable."
          : `⚠️ Analysis failed: ${msg}. You can still score manually.`
      );
      setMode("home"); // go back to home with error shown, not camera
    } finally {
      setAnalysing(false);
    }
  };

  const WINDS_MAP = {E:"🀀",S:"🀁",W:"🀂",N:"🀃"};

  const scoringName = players.find(p => p.id === selectedWinner)?.name;
  const winnerBlock = players.length > 0 && (
    <div className="mj-card" style={{padding:16,marginBottom:12}}>
      {heldDiscard && (
        <div style={{marginBottom:12,padding:"10px 12px",borderRadius:12,background:"#FFF6E5",
          border:"1px solid rgba(183,121,31,0.3)",fontSize:13,color:"#8A5A12",fontWeight:700,lineHeight:1.45}}>
          Same discard — score the next winner. East does not pass until this tile is done.
        </div>
      )}
      {selectedWinners.length > 1 && (
        <div style={{marginBottom:12,padding:"10px 12px",borderRadius:12,background:"#F4F1EA",
          fontSize:13,color:"var(--mj-ink)",fontWeight:700}}>
          Scoring {scoringName || "next winner"} · {scoringIdx + 1} of {selectedWinners.length}
        </div>
      )}
      <div style={{fontSize:12,color:"var(--mj-muted)",letterSpacing:0.2,fontWeight:600,marginBottom:6}}>
        {selectedWinType==="discard" || !selectedWinType ? "Who won? Tap every winner on this tile." : "Who won?"}
      </div>
      {(selectedWinType==="discard" || !selectedWinType) && (
        <div style={{fontSize:11,color:"var(--mj-muted)",marginBottom:10,lineHeight:1.45}}>
          A discard can be won by more than one player. Self-pick is one winner only.
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
        {players.filter(p => !(heldDiscard?.winnerIds || []).includes(p.id)).map(p=>{
          const isSel = selectedWinners.includes(p.id);
          const lockedOut = selectedWinType==="discard" && selectedDiscarder===p.id;
          return (
            <button key={p.id} disabled={lockedOut}
              onClick={()=>{
                setSelectedWinners(cur => {
                  if (selectedWinType === "self_pick") return [p.id];
                  if (cur.includes(p.id)) return cur.filter(id => id !== p.id);
                  return [...cur, p.id];
                });
                setScoringIdx(0);
                setWinnerScores({});
                if (selectedDiscarder === p.id) setSelectedDiscarder(null);
              }}
              style={{padding:"12px 10px",borderRadius:12,border:`1.5px solid ${isSel?p.color:"var(--mj-line)"}`,
                background:isSel?`${p.color}25`:"transparent",cursor:lockedOut?"default":"pointer",textAlign:"left",
                opacity:lockedOut?0.4:1}}>
              <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                <span style={{fontSize:16}}>{WINDS_MAP[p.windId]||"🀀"}</span>
                <span style={{fontSize:15,fontWeight:700,color:isSel?p.color:"var(--mj-ink)"}}>{p.name}</span>
              </div>
              <div style={{fontSize:10,color:"var(--mj-muted)"}}>
                {p.windId==="E"?"East · Dealer":p.windId==="S"?"South":p.windId==="W"?"West":"North"}
                {isSel && selectedWinners.length>1 ? ` · win ${selectedWinners.indexOf(p.id)+1}` : ""}
              </div>
            </button>
          );
        })}
      </div>
      <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:8}}>How did they win?</div>
      <div style={{display:"flex",gap:8,marginBottom: selectedWinType==="discard"?12:0}}>
        {[
          {id:"self_pick", label:"Self pick", sub:"All pay the score · East pays +1"},
          {id:"discard", label:"Discard", sub:"Discarder pays each winner"},
        ].map(wt=>{
          const sel = selectedWinType===wt.id;
          const lockSelf = !!heldDiscard && wt.id==="self_pick";
          return (
            <button key={wt.id} disabled={lockSelf}
              onClick={()=>{
                setSelectedWinType(wt.id);
                if (wt.id !== "discard") {
                  setSelectedDiscarder(null);
                  setSelectedWinners(cur => cur.slice(0, 1));
                }
              }}
              style={{flex:1,padding:"12px 10px",borderRadius:12,textAlign:"left",cursor:lockSelf?"default":"pointer",
                border:`1.5px solid ${sel?game.color:"var(--mj-line)"}`,
                background:sel?`${game.color}20`:"transparent",opacity:lockSelf?0.4:1}}>
              <div style={{fontSize:14,fontWeight:700,color:sel?game.accent:"var(--mj-ink)",marginBottom:3}}>{wt.label}</div>
              <div style={{fontSize:10,color:"var(--mj-muted)",lineHeight:1.4}}>{wt.sub}</div>
            </button>
          );
        })}
      </div>
      {selectedWinType==="discard" && (
        <div>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:8}}>Who discarded?</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {players.filter(p=>!selectedWinners.includes(p.id)).map(p=>{
              const sel = selectedDiscarder===p.id;
              return (
                <button key={p.id} onClick={()=>setSelectedDiscarder(p.id)}
                  style={{padding:"7px 12px",borderRadius:20,cursor:"pointer",
                    border:`1.5px solid ${sel?p.color:"var(--mj-line)"}`,
                    background:sel?`${p.color}25`:"transparent",
                    display:"flex",alignItems:"center",gap:5}}>
                  <span>{WINDS_MAP[p.windId]||"🀀"}</span>
                  <span style={{fontSize:12,fontWeight:600,color:sel?p.color:"var(--mj-muted)"}}>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  // ── HOME ──
  if (mode === "home") return (
    <div>
      <div style={{marginBottom:14}}>
        <div className="mj-title" style={{fontSize:24}}>Score the hand</div>
        <div className="mj-meta">Type the points, answer the questions, or scan the tiles.</div>
      </div>
      {winnerBlock}

      <div className="mj-card" style={{padding:20,marginBottom:12}}>
        <div style={{fontSize:17,fontWeight:700,color:"var(--mj-ink)",marginBottom:6}}>Type the points</div>
        <div style={{fontSize:13,color:"var(--mj-muted)",lineHeight:1.6,marginBottom:12}}>Already know the total? Enter it and we work out who pays.</div>
        <button onClick={()=>setMode("enter")}
          style={{width:"100%",padding:13,background:"var(--mj-ink)",border:"none",borderRadius:12,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer"}}>
          Enter score
        </button>
      </div>

      <div className="mj-card" style={{padding:20,marginBottom:12}}>
        <div style={{fontSize:17,fontWeight:700,color:"var(--mj-ink)",marginBottom:6}}>Answer the questions</div>
        <div style={{fontSize:13,color:"var(--mj-muted)",lineHeight:1.6,marginBottom:12}}>Walk the Dubai checklist. Same math as the sheet.</div>
        <button onClick={()=>{ setPrefilledAnswers(buildWindPrefill({}, selectedWinner)); setAiResult(null); setMode("wizard"); }}
          style={{width:"100%",padding:12,background:"transparent",border:"1px solid var(--mj-line)",borderRadius:12,color:"var(--mj-ink)",fontSize:14,fontWeight:700,cursor:"pointer"}}>
          Start wizard
        </button>
      </div>

      <div className="mj-card" style={{padding:20}}>
        <div style={{fontSize:17,fontWeight:700,color:"var(--mj-ink)",marginBottom:4}}>Scan tiles</div>
        <div style={{fontSize:12,color:game.accent,fontWeight:600,marginBottom:8}}>Optional · Claude fills the checklist</div>
        <div style={{fontSize:13,color:"var(--mj-muted)",lineHeight:1.6,marginBottom:16}}>
          Photograph the winning tiles. You can still change every answer before the total is calculated.
        </div>
        {analysisError && (
          <div style={{background:"rgba(220,80,80,0.12)",border:"0.5px solid rgba(220,80,80,0.3)",borderRadius:8,padding:"8px 12px",marginBottom:12,fontSize:12,color:"#E05050"}}>{analysisError}</div>
        )}
        <button onClick={()=>{ setMode("camera"); setTimeout(startCamera,100); }}
          style={{width:"100%",padding:13,background:"transparent",border:"1px solid var(--mj-line)",borderRadius:12,color:"var(--mj-ink)",fontSize:14,fontWeight:700,cursor:"pointer"}}>
          Open camera
        </button>
      </div>
    </div>
  );

  // ── ENTER SCORE ──
  if (mode === "enter") {
    const pts = Number(manualPts);
    const ptsOk = Number.isFinite(pts) && pts > 0;
    const winOk = !players.length || (selectedWinners.length && selectedWinType && (selectedWinType !== "discard" || selectedDiscarder));
    return (
      <div>
        {winnerBlock}
        <div className="mj-card" style={{padding:20}}>
          <div style={{fontSize:17,fontWeight:700,color:"var(--mj-ink)",marginBottom:6}}>Hand points</div>
          <div style={{fontSize:13,color:"var(--mj-muted)",lineHeight:1.6,marginBottom:14}}>
            Type the total from the sheet. Payments are calculated after this.
          </div>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            autoFocus
            value={manualPts}
            onChange={e=>setManualPts(e.target.value)}
            placeholder="e.g. 18"
            style={{width:"100%",padding:"16px 14px",borderRadius:12,border:"1.5px solid var(--mj-line)",
              background:"#FFFFFF",color:"var(--mj-ink)",fontSize:28,fontWeight:800,letterSpacing:"-0.6px",
              outline:"none",fontFamily:"inherit",marginBottom:14,boxSizing:"border-box"}}
          />
          <button
            disabled={!ptsOk || !winOk}
            onClick={()=>finishScore(pts)}
            style={{width:"100%",padding:13,background:game.color,border:"none",borderRadius:12,
              color:"#141210",fontSize:15,fontWeight:700,cursor:ptsOk&&winOk?"pointer":"default",
              opacity:ptsOk&&winOk?1:0.45}}>
            Calculate payments →
          </button>
          {!winOk && (
            <div style={{marginTop:10,fontSize:13,color:"var(--mj-muted)"}}>Pick who won and how they won first.</div>
          )}
          <button type="button" onClick={()=>setMode("home")}
            style={{marginTop:8,width:"100%",padding:10,background:"none",border:"0.5px solid var(--mj-line)",
              borderRadius:12,color:"var(--mj-muted)",fontSize:13,fontWeight:600,cursor:"pointer"}}>
            Back
          </button>
        </div>
      </div>
    );
  }

  // ── CAMERA ──
  if (mode === "camera") return (
    <div>
      <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.5,textTransform:"uppercase",marginBottom:14}}>Photograph the winning hand</div>
      <div style={{background:"#FFFFFF",borderRadius:10,padding:"10px 14px",marginBottom:12,fontSize:12,color:"var(--mj-muted)",lineHeight:1.6}}>
        💡 <strong style={{color:"var(--mj-muted)"}}>Tips:</strong> Good lighting · All 17 tiles face-up · Flowers visible · Avoid glare
      </div>
      {cameraActive && (
        <div>
          <div style={{position:"relative",borderRadius:14,overflow:"hidden",marginBottom:12}}>
            <video ref={videoRef} autoPlay playsInline muted
              style={{width:"100%",height:"220px",objectFit:"cover",display:"block",borderRadius:14,background:"#000"}}
            />
            <div style={{position:"absolute",inset:0,border:`2px solid ${game.color}`,borderRadius:14,pointerEvents:"none"}}/>
            {/* Corner guides */}
            {[[0,0],[1,0],[0,1],[1,1]].map(([x,y],i)=>(
              <div key={i} style={{position:"absolute",width:20,height:20,
                top:x===0?8:"auto",bottom:x===1?8:"auto",
                left:y===0?8:"auto",right:y===1?8:"auto",
                borderTop:x===0?`3px solid ${game.color}`:"none",
                borderBottom:x===1?`3px solid ${game.color}`:"none",
                borderLeft:y===0?`3px solid ${game.color}`:"none",
                borderRight:y===1?`3px solid ${game.color}`:"none",
              }}/>
            ))}
            <div style={{position:"absolute",bottom:12,left:"50%",transform:"translateX(-50%)",background:"rgba(0,0,0,0.7)",borderRadius:20,padding:"5px 14px",fontSize:12,color:game.accent,whiteSpace:"nowrap"}}>
              Show all 17 tiles clearly
            </div>
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>{stopCamera();setMode("home");}}
              style={{flex:1,padding:11,background:"none",border:"0.5px solid rgba(220,80,80,0.4)",borderRadius:10,color:"#E05050",fontSize:13,fontWeight:600,cursor:"pointer"}}>Cancel</button>
            <button onClick={takePhotoAndAnalyse}
              style={{flex:2,padding:11,background:game.color,border:"none",borderRadius:10,color:"#0E0C0A",fontSize:15,fontWeight:700,cursor:"pointer"}}>
              📸 Capture & Analyse
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // ── ANALYSING ──
  if (mode === "analysing") return (
    <div style={{textAlign:"center",padding:"32px 16px"}}>
      {capturedThumb && (
        <div style={{marginBottom:20,borderRadius:12,overflow:"hidden",
          border:`1px solid ${game.color}40`,height:220}}>
          <img src={capturedThumb} alt="captured hand"
            style={{width:"100%",height:"100%",objectFit:"cover",display:"block",opacity:0.7}}/>
        </div>
      )}
      <div style={{fontSize:32,marginBottom:12}}>🀄</div>
      <div style={{fontSize:16,fontWeight:700,color:"var(--mj-ink)",marginBottom:6}}>Analysing tiles…</div>
      <div style={{fontSize:13,color:"var(--mj-muted)",lineHeight:1.7}}>
        Claude is identifying your tiles,<br/>detecting flowers, dragons, and hand patterns.
      </div>
      {/* Animated dots */}
      <div style={{marginTop:20,display:"flex",justifyContent:"center",gap:8}}>
        {[0,1,2].map(i=>(
          <div key={i} style={{width:8,height:8,borderRadius:"50%",background:game.color,opacity:0.4,animation:`pulse${i} 1.2s ${i*0.4}s ease-in-out infinite`}}/>
        ))}
      </div>
      <style>{`
        @keyframes pulse0{0%,100%{opacity:0.3;transform:scale(1)}50%{opacity:1;transform:scale(1.3)}}
        @keyframes pulse1{0%,100%{opacity:0.3;transform:scale(1)}50%{opacity:1;transform:scale(1.3)}}
        @keyframes pulse2{0%,100%{opacity:0.3;transform:scale(1)}50%{opacity:1;transform:scale(1.3)}}
        div[style*="pulse0"]{animation:pulse0 1.2s 0s ease-in-out infinite}
        div[style*="pulse1"]{animation:pulse1 1.2s 0.4s ease-in-out infinite}
        div[style*="pulse2"]{animation:pulse2 1.2s 0.8s ease-in-out infinite}
      `}</style>
    </div>
  );

    // ── REVIEW AI RESULT ──
  if (mode === "review" && aiResult) {
    const confColor = aiResult.confidence==="high"?"#8FBC8F":aiResult.confidence==="medium"?game.accent:"#E05050";
    const confLabel = aiResult.confidence==="high"?"High confidence":aiResult.confidence==="medium"?"Medium — review answers":"Low confidence — check carefully";
    const tilesOk = aiResult.tiles_visible !== false;

    return (
      <div>
        {/* Thumbnail — cropped to same 220px height as preview */}
        {capturedThumb && (
          <div style={{borderRadius:12,overflow:"hidden",
            border:`1px solid ${game.color}40`,marginBottom:14,height:220}}>
            <img src={capturedThumb} alt="captured hand"
              style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
          </div>
        )}

        {/* ── NOT ENOUGH TILES warning ── */}
        {tilesOk && aiResult.tile_count !== undefined && aiResult.tile_count < 17 && (
          <div style={{background:"rgba(220,80,80,0.12)",border:"1px solid rgba(220,80,80,0.4)",
            borderRadius:12,padding:"12px 14px",marginBottom:14}}>
            <div style={{fontSize:14,fontWeight:700,color:"#E05050",marginBottom:6}}>
              ⚠️ Only {aiResult.tile_count} tiles detected — need 17
            </div>
            <div style={{fontSize:13,color:"rgba(220,160,160,0.85)",lineHeight:1.6,marginBottom:6}}>
              This would be a <strong style={{color:"#E05050"}}>False Mahjong</strong> — a valid winning hand requires exactly 17 tiles (16 hand tiles + winning tile, plus any flower tiles).
            </div>
            <div style={{fontSize:12,color:"rgba(200,160,160,0.65)",lineHeight:1.7,marginBottom:12}}>
              Make sure all tiles are visible in the photo, including:
              {"\n"}• The winning tile (placed horizontally)
              {"\n"}• All flower tiles (placed to the side)
              {"\n"}• No tiles are hidden behind others
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>{ setMode("camera"); setTimeout(startCamera,100); setCapturedThumb(null); setAiResult(null); }}
                style={{flex:1,padding:10,background:game.color,border:"none",borderRadius:8,
                  color:"#0E0C0A",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                📷 Retake photo
              </button>
              <button onClick={()=>{ setPrefilledAnswers(buildWindPrefill({}, selectedWinner)); setMode("wizard"); }}
                style={{flex:1,padding:10,background:"none",border:`0.5px solid ${game.color}50`,
                  borderRadius:8,color:game.accent,fontSize:13,fontWeight:600,cursor:"pointer"}}>
                Score manually
              </button>
            </div>
          </div>
        )}

        {/* Tiles not visible warning */}
        {!tilesOk && (
          <div style={{background:"rgba(220,80,80,0.12)",border:"1px solid rgba(220,80,80,0.4)",
            borderRadius:12,padding:"12px 14px",marginBottom:14}}>
            <div style={{fontSize:14,fontWeight:700,color:"#E05050",marginBottom:4}}>⚠️ Tiles not clearly visible</div>
            <div style={{fontSize:12,color:"rgba(220,160,160,0.8)",lineHeight:1.6,marginBottom:10}}>
              The photo didn't show enough tiles to analyse. Try again with:
            </div>
            <div style={{fontSize:12,color:"rgba(220,160,160,0.7)",lineHeight:1.8}}>
              • All 17 tiles laid flat and face-up{"\n"}
              • Good lighting, no shadows{"\n"}
              • Camera closer to the tiles{"\n"}
              • Avoid glare on the tile surface
            </div>
            <div style={{display:"flex",gap:8,marginTop:12}}>
              <button onClick={()=>{ setMode("camera"); setTimeout(startCamera,100); setCapturedThumb(null); setAiResult(null); }}
                style={{flex:1,padding:10,background:game.color,border:"none",borderRadius:8,
                  color:"#0E0C0A",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                📷 Retake photo
              </button>
              <button onClick={()=>{ setPrefilledAnswers(buildWindPrefill({}, selectedWinner)); setMode("wizard"); }}
                style={{flex:1,padding:10,background:"none",border:`0.5px solid ${game.color}50`,borderRadius:8,
                  color:game.accent,fontSize:13,fontWeight:600,cursor:"pointer"}}>
                Score manually
              </button>
            </div>
          </div>
        )}

        {/* AI summary — only if tiles visible AND count is valid */}
        {tilesOk && (aiResult.tile_count === undefined || aiResult.tile_count >= 17) && (
          <div>
            <div style={{background:"#FFFFFF",borderRadius:12,border:`1px solid ${game.color}40`,padding:14,marginBottom:14}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                <div style={{fontSize:13,fontWeight:700,color:"var(--mj-ink)"}}>🤖 AI Analysis</div>
                <div style={{fontSize:11,fontWeight:700,color:confColor,background:`${confColor}18`,padding:"2px 8px",borderRadius:10}}>{confLabel}</div>
              </div>
              <div style={{fontSize:13,color:"var(--mj-muted)",lineHeight:1.6,marginBottom:12}}>{aiResult.ai_notes}</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {aiResult.flower_count>0&&<Chip label={`🌸 ${aiResult.flower_count} flower${aiResult.flower_count>1?"s":""}`} color={game.color}/>}
                {aiResult.flower_count===0&&<Chip label="No flowers" color="#5A8A6A"/>}
                {aiResult.suit_type&&<Chip label={{"pure":"Pure Suit","semi_pure":"Semi Pure","two_suit":"2 Suits, no honours","two_suit_clean":"2 Suits, no flowers/honours","all_five":"All 5 Suits","mixed":"Mixed"}[aiResult.suit_type]||aiResult.suit_type} color={game.color}/>}
                {aiResult.hand_type&&<Chip label={{"all_sheung":"All Sheung","all_pong":"All Pong","special":"Special Hand","mixed":"Mixed"}[aiResult.hand_type]||aiResult.hand_type} color={game.color}/>}
                {aiResult.pong_dragon>0&&<Chip label={`${aiResult.pong_dragon} Dragon Pong`} color="#C8923A"/>}
                {aiResult.pong_wind>0&&<Chip label={`${aiResult.pong_wind} Wind Pong`} color="#5B4A9E"/>}
                {aiResult.good_eye&&<Chip label="Good Eye (2/5/8)" color="#8FBC8F"/>}
                {aiResult.special_hand&&aiResult.special_hand!=="none"&&<Chip label={aiResult.special_hand.toUpperCase()} color="#E05050"/>}
                {aiResult.dragon_run&&aiResult.dragon_run!=="none"&&<Chip label="Dragon Run" color="#C8923A"/>}
              </div>
            </div>

            <div style={{fontSize:12,color:"var(--mj-muted)",marginBottom:12,lineHeight:1.6}}>
              Pre-filled from photo. Review and adjust any answers in the wizard.
            </div>

            {/* Winner picker */}
            {players.length > 0 && (
              <div style={{background:"#FFFFFF",borderRadius:10,border:"0.5px solid var(--mj-line)",padding:12,marginBottom:12}}>
                <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:8}}>Who won?</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {players.map(p=>{
                    const WINDS_MAP = {E:"🀀",S:"🀁",W:"🀂",N:"🀃"};
                    const isSelected = selectedWinners.includes(p.id);
                    return (
                      <button key={p.id} onClick={()=>setSelectedWinners(cur => selectedWinType==="self_pick" ? [p.id] : (cur.includes(p.id) ? cur.filter(id=>id!==p.id) : [...cur, p.id]))}
                        style={{padding:"6px 12px",borderRadius:20,
                          border:`1.5px solid ${isSelected?p.color:"var(--mj-line)"}`,
                          background:isSelected?`${p.color}25`:"transparent",
                          cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
                        <span style={{fontSize:13}}>{WINDS_MAP[p.windId]||"🀀"}</span>
                        <span style={{fontSize:12,fontWeight:isSelected?700:500,
                          color:isSelected?p.color:"var(--mj-muted)"}}>{p.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{display:"flex",gap:10,marginBottom:12}}>
              <button onClick={()=>{ setMode("camera"); setTimeout(startCamera,100); setCapturedThumb(null); setAiResult(null); }}
                style={{flex:1,padding:10,background:"none",border:"0.5px solid var(--mj-line)",borderRadius:10,color:"var(--mj-muted)",fontSize:12,fontWeight:600,cursor:"pointer"}}>
                Retake
              </button>
              <button onClick={()=>{ setPrefilledAnswers(buildWindPrefill(prefilledAnswers, selectedWinner)); setMode("wizard"); }}
                style={{flex:2,padding:10,background:game.color,border:"none",borderRadius:10,color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:"pointer"}}>
                Continue to scoring →
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── WIZARD ──
  if (mode === "wizard") return (
    <div>
      {aiResult && (
        <div style={{background:`${game.color}12`,border:`0.5px solid ${game.color}40`,borderRadius:10,padding:"10px 14px",marginBottom:14}}>
          <div style={{fontSize:11,color:game.accent,fontWeight:600,marginBottom:4}}>🤖 AI pre-filled answers from your photo</div>
          <div style={{fontSize:12,color:"var(--mj-muted)"}}>Questions already answered by AI are marked. You can change any answer.</div>
        </div>
      )}
      <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.5,textTransform:"uppercase",marginBottom:14}}>Dubai Scoring Wizard</div>
      <DxbWizard
        key={`wiz-${selectedWinner || "x"}-${scoringIdx}`}
        accentColor={game.color}
        accent={game.accent}
        prefilled={prefilledAnswers}
        aiResult={aiResult}
        onDone={(score)=>{
          const ids = selectedWinners;
          const more = ids.length > 1 && scoringIdx + 1 < ids.length;
          finishScore(score);
          setAiResult(null);
          setCapturedThumb(null);
          setPrefilledAnswers({});
          if (!more) setMode("home");
        }}
      />
      <button onClick={()=>setMode("home")}
        style={{marginTop:12,width:"100%",padding:10,background:"none",border:"0.5px solid var(--mj-line)",borderRadius:10,color:"var(--mj-muted)",fontSize:12,cursor:"pointer"}}>
        ← Back
      </button>
    </div>
  );

  return null;
}

// Small chip component for AI summary
function Chip({ label, color }) {
  return (
    <div style={{fontSize:11,fontWeight:600,color:color,background:`${color}18`,border:`0.5px solid ${color}40`,borderRadius:12,padding:"3px 9px"}}>
      {label}
    </div>
  );
}

// ─── GAMES DATA ───────────────────────────────────────────────────────────────

const GAMES = [
  {
    id:"dubai", name:"Dubai Style", sub:"16-tile · Taiwanese variant",
    tiles:144, tileHand:16, winHand:17, unit:"Points",
    color:"#B7791F", accent:"#7A4E0E",
    description:"Dubai community Taiwanese Mahjong. 16 tiles (17 to win). Additive point scoring from the Dubai 2025 Rulebook. Uses Sheung/Pong/Gong terminology. Includes Closing, Chasing, Nico Nico, Jade/Ruby/Diamond and more.",
  },
  {
    id:"taiwanese", name:"Taiwanese", sub:"16-tile · 台灣麻將",
    tiles:144, tileHand:16, winHand:17, unit:"Tai (台)",
    color:"#4A7FA5", accent:"#88C0D0",
    description:"Standard Taiwanese Mahjong. 16-tile hand (17 to win). Linear tai scoring — additive, no minimum required. Self-draw pays 3× from all opponents.",
  },
  {
    id:"hk", name:"Hong Kong", sub:"13-tile · 粵語",
    tiles:144, tileHand:13, winHand:14, unit:"Faan",
    color:"#7A5C8C", accent:"#B794C4",
    description:"Most widely played. 13-tile hand (14 to win). Exponential faan scoring — doubles per faan, minimum 3 faan to win.",
  },
  {
    id:"riichi", name:"Japanese Riichi", sub:"13-tile · RCR",
    tiles:136, tileHand:13, winHand:14, unit:"Han + Fu",
    color:"#5A8A6A", accent:"#8FBC8F",
    description:"Competitive variant. 13-tile hand. Requires ≥1 yaku. Features Riichi bet, Dora tiles, Furiten rule.",
  },
];

// ─── DUBAI SCORING REFERENCE ─────────────────────────────────────────────────
const DXB_REF = [
  { section:"Always Add First", items:[{name:"Mahjong / Winning",pts:5},{name:"Closing / Calling your hand",pts:5}] },
  { section:"Winning Tile", items:[{name:"Self Pick from Wall",pts:5},{name:"Self Pick from Flower Wall",pts:5},{name:"Concealed Hand — Discard win",pts:5},{name:"Concealed Hand — Self Pick",pts:10},{name:"Fully Exposed / Last Man Standing",pts:15},{name:"Win within 7 tiles in the sea",pts:50},{name:"Human Hand — within 4 tiles",pts:80},{name:"Seabed — last tile from wall",pts:20},{name:"Rob a Gong",pts:10},{name:"East Seat / Dealer — East wins OR East discards the Mahjong tile",pts:1},{name:"Earthly — first discard by East",pts:90},{name:"Heavenly — dealer on deal",pts:100}] },
  { section:"Flowers", items:[{name:"Each Flower tile",pts:1},{name:"Flower of player's seat (+1 bonus each)",pts:"+1"},{name:"Mixed Bouquet (red+blue 1-4)",pts:5},{name:"Pure Bouquet (full set same colour)",pts:10},{name:"7 Flowers — Instant Win (20 E / 22 S / 24 W / 26 N)",pts:"20–26"},{name:"8 Flowers — Instant Win",pts:40},{name:"No Flowers",pts:1},{name:"No Honour tiles",pts:1},{name:"No Flowers AND No Honours",pts:5},{name:"No Flowers/Honours in All Sheung (includes the 5)",pts:15}] },
  { section:"Pair / Eyes", items:[{name:"Good Eyes — pair of 2s, 5s, or 8s (any suit)",pts:2},{name:"True Single Wait",pts:2},{name:"False Single Wait (min 3 tiles)",pts:2},{name:"Calling by Pairs",pts:2}] },
  { section:"Suit Hands", items:[{name:"2 Suits — no winds or dragons (flowers OK)",pts:5},{name:"2 Suits — no flowers, no honours",pts:15},{name:"Semi Pure — One Suit + Honours",pts:30},{name:"Pure Suit — One Suit Only",pts:90},{name:"All 5 Suits (3 suits + winds + dragons)",pts:10},{name:"Pure Honour — winds and dragons only",pts:140}] },
  { section:"Sheung (Sequence) Hands", items:[{name:"All Sheung Hand",pts:5},{name:"All Sheung — No Honours, No Flowers",pts:15},{name:"Step Up (3 sequential sheungs, any suit)",pts:5},{name:"All Step Up (5 sheungs)",pts:20}] },
  { section:"Dragon Run (1-9 complete run — mix and pure can both count)", items:[{name:"Mixed Dragon — Exposed/Partial",pts:5},{name:"Mixed Dragon — Concealed",pts:10},{name:"Pure Dragon — Exposed/Partial",pts:15},{name:"Pure Dragon — Concealed",pts:20}] },
  { section:"Brothers (Same Suit Sheungs)", items:[{name:"2 Sets Brother Sheungs",pts:5},{name:"3 Sets Brother Sheungs",pts:15},{name:"4 Sets Brother Sheungs",pts:30}] },
  { section:"Sisters (Diff Suit Same Sheungs)", items:[{name:"2 Sets Sister Sheungs",pts:3},{name:"3 Sets Sister Sheungs",pts:10},{name:"4 Sets Sister Sheungs",pts:25},{name:"5 Sets Sister Sheungs",pts:40}] },
  { section:"Pong (Triplet) Hands", items:[{name:"All Pong Hand (5 pongs + pair)",pts:25}] },
  { section:"Winds (per Pong)", items:[{name:"Pong of any Wind",pts:1},{name:"+1 if it's your Seat Wind",pts:"+1"},{name:"+1 if it's the Round Wind",pts:"+1"},{name:"Little 3 Winds (2 pongs + pair)",pts:15},{name:"Big 3 Winds (3 pongs)",pts:30},{name:"Little 4 Winds (3 pongs + pair)",pts:60},{name:"Big 4 Winds (4 pongs)",pts:80}] },
  { section:"Dragons (per Pong)", items:[{name:"Pong of any Dragon",pts:2},{name:"Little Dragon (2 pongs + pair)",pts:20},{name:"Big Dragon (3 pongs)",pts:40}] },
  { section:"Sister Pongs (Diff Suit)", items:[{name:"2 Sets Sister Pongs",pts:5},{name:"3 Sets Sister Pongs",pts:15}] },
  { section:"Uncle Pongs (Same Suit Sequential)", items:[{name:"111+222 (2 sets)",pts:5},{name:"111+222+333 (3 sets)",pts:15},{name:"...+444 (4 sets)",pts:30},{name:"...+555 (5 sets)",pts:60},{name:"...+55+66 pair (5+pair)",pts:80}] },
  { section:"Concealed Pongs", items:[{name:"2 Concealed Pongs",pts:5},{name:"3 Concealed Pongs",pts:15},{name:"4 Concealed Pongs",pts:30},{name:"5 Concealed Pongs",pts:80},{name:"5 Concealed Pongs — Self Draw, No Gong",pts:100}] },
  { section:"Gong (Kong = 4 of same)", items:[{name:"Open Gong (counts as 1 Concealed Pong)",pts:1},{name:"Concealed Gong (+collect 5 pts each immediately)",pts:2},{name:"Win by Robbing a Gong",pts:10},{name:"Four in 2 Ways (same 4 tiles = Sheung+Pong)",pts:5},{name:"Four in 3 Ways (2 Sheungs + pair)",pts:15},{name:"Four in 4 Ways (4 Sheungs)",pts:20}] },
  { section:"Terminals (1s and 9s)", items:[{name:"No Terminal Tiles (with honours OK)",pts:5},{name:"Simple hand — No Terminals AND No Honours",pts:5},{name:"All Terminals WITH Honours",pts:20},{name:"All Terminals — No Honours",pts:40},{name:"1×Terminal Pong Set (111+999 same suit)",pts:5},{name:"2×Terminal Pong Sets (mix)",pts:20},{name:"1×Terminal Sheung (123+789 same suit)",pts:5},{name:"2×Terminal Pure Sheung Sets",pts:20}] },
  { section:"Special Hands", items:[{name:"Nico Nico (7 pairs + 1 pong) — No Closing",pts:40},{name:"Nico Nico + 1 Gong",pts:"+10"},{name:"Nico Nico + 2 Gongs",pts:"+25"},{name:"13 Orphans — No Closing",pts:90},{name:"16 Orphans — No Closing",pts:50},{name:"16 Orphans sister sheungs",pts:"+5"},{name:"16 Orphans with 1s & 9s in all suits",pts:"+10"},{name:"Jade Hand (Green Dragon pong + all Bamboo)",pts:20},{name:"Ruby Hand (Red Dragon pong + all Characters)",pts:20},{name:"Diamond Hand (White Dragon pong + all Circles)",pts:20},{name:"Chicken Hand (only 1 pt before Mahjong)",pts:20}] },
  { section:"Payments", items:[
    {name:"Self Pick — each loser pays the hand score; East / dealer pays +1 extra",pts:"+1"},
    {name:"Discard win — only the discarder pays the hand score",pts:"—"},
  ]},
  { section:"Penalties", items:[{name:"False Mahjong — 25 to each other player (dealer stays)",pts:-25},{name:"Chasing Wind/Dragon Tiles",pts:-5},{name:"Chasing Suit Tiles",pts:-10}] },
  { section:"Draw / Bank", items:[
    {name:"Draw / wall out — each pays 5 into the Bank, East moves",pts:-5},
    {name:"Bank keeps adding on every draw",pts:"…"},
    {name:"Next Self Pick takes the whole Bank, then Bank resets to 0",pts:"Bank"},
    {name:"Discard wins do not take the Bank",pts:"—"},
  ] },
];

// ─── HANDS DATA ───────────────────────────────────────────────────────────────

const DXB_HANDS = [
  { name:"Sheung (Sequence)", pts:"—", cat:"basic", desc:"3 consecutive tiles in the same suit. Can only claim from the player to your right.",
    groups:[{label:"sheung",tiles:[{suit:"man",n:3},{suit:"man",n:4},{suit:"man",n:5}]},{label:"sheung",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"sheung",tiles:[{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3}]},{label:"sheung",tiles:[{suit:"man",n:7},{suit:"man",n:8},{suit:"man",n:9}]},{label:"sheung",tiles:[{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4}]},{label:"pair",tiles:[{suit:"bam",n:7},{suit:"bam",n:7}]}]},
  { name:"Pong (Triplet)", pts:"—", cat:"basic", desc:"3 identical tiles. Can be claimed from any player's discard.",
    groups:[{label:"pong",tiles:[{suit:"man",n:4},{suit:"man",n:4},{suit:"man",n:4}]},{label:"sheung",tiles:[{suit:"pin",n:5},{suit:"pin",n:6},{suit:"pin",n:7}]},{label:"sheung",tiles:[{suit:"bam",n:3},{suit:"bam",n:4},{suit:"bam",n:5}]},{label:"sheung",tiles:[{suit:"man",n:1},{suit:"man",n:2},{suit:"man",n:3}]},{label:"sheung",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"pair",tiles:[{suit:"bam",n:9},{suit:"bam",n:9}]}]},
  { name:"Gong (Kong = 4 tiles)", pts:1, cat:"basic", desc:"4 identical tiles. Open Gong = 1 Concealed Pong. Immediately draw replacement tile.",
    groups:[{label:"open gong +1pt",tiles:[{suit:"bam",n:7},{suit:"bam",n:7},{suit:"bam",n:7},{suit:"bam",n:7}]},{label:"sheung",tiles:[{suit:"man",n:2},{suit:"man",n:3},{suit:"man",n:4}]},{label:"sheung",tiles:[{suit:"pin",n:5},{suit:"pin",n:6},{suit:"pin",n:7}]},{label:"sheung",tiles:[{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3}]},{label:"sheung",tiles:[{suit:"man",n:6},{suit:"man",n:7},{suit:"man",n:8}]},{label:"pair",tiles:[{suit:"pin",n:1},{suit:"pin",n:1}]}]},
  { name:"All Sheung (All Sequences)", pts:5, cat:"sheung", desc:"All 5 melds are sheungs (sequences). Honours and flowers allowed.",
    groups:[{label:"sheung",tiles:[{suit:"man",n:1},{suit:"man",n:2},{suit:"man",n:3}]},{label:"sheung",tiles:[{suit:"pin",n:4},{suit:"pin",n:5},{suit:"pin",n:6}]},{label:"sheung",tiles:[{suit:"bam",n:2},{suit:"bam",n:3},{suit:"bam",n:4}]},{label:"sheung",tiles:[{suit:"man",n:6},{suit:"man",n:7},{suit:"man",n:8}]},{label:"sheung",tiles:[{suit:"pin",n:7},{suit:"pin",n:8},{suit:"pin",n:9}]},{label:"pair",tiles:[{suit:"bam",n:6},{suit:"bam",n:6}]}]},
  { name:"Step-Up Sheung", pts:5, cat:"sheung", desc:"3 sheungs each stepping 1 number up. Any suit combo. Claim once only per hand.",
    groups:[{label:"sheung 1",tiles:[{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4}]},{label:"sheung 2 (+1)",tiles:[{suit:"man",n:3},{suit:"man",n:4},{suit:"man",n:5}]},{label:"sheung 3 (+1)",tiles:[{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6}]},{label:"sheung",tiles:[{suit:"man",n:7},{suit:"man",n:8},{suit:"man",n:9}]},{label:"sheung",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"pair",tiles:[{suit:"bam",n:8},{suit:"bam",n:8}]}]},
  { name:"All Step-Up Hand", pts:20, cat:"sheung", desc:"All 5 melds are sheungs stepping up in order. Can be exposed or concealed.",
    groups:[{label:"step 1",tiles:[{suit:"man",n:2},{suit:"man",n:3},{suit:"man",n:4}]},{label:"step 2",tiles:[{suit:"pin",n:3},{suit:"pin",n:4},{suit:"pin",n:5}]},{label:"step 3",tiles:[{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6}]},{label:"step 4",tiles:[{suit:"man",n:5},{suit:"man",n:6},{suit:"man",n:7}]},{label:"step 5",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"pair",tiles:[{suit:"bam",n:9},{suit:"bam",n:9}]}]},
  { name:"Mixed Dragon Run", pts:5, cat:"dragon", desc:"Complete 1-9 run across ALL three suits. Exposed or partially concealed. Can also take Pure Dragon if both are in the hand.",
    groups:[{label:"1-3 (pin)",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"4-6 (man)",tiles:[{suit:"man",n:4},{suit:"man",n:5},{suit:"man",n:6}]},{label:"7-9 (bam)",tiles:[{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}]},{label:"sheung",tiles:[{suit:"man",n:2},{suit:"man",n:3},{suit:"man",n:4}]},{label:"sheung",tiles:[{suit:"pin",n:5},{suit:"pin",n:6},{suit:"pin",n:7}]},{label:"pair",tiles:[{suit:"bam",n:5},{suit:"bam",n:5}]}]},
  { name:"Pure Dragon Run — Concealed", pts:20, cat:"dragon", desc:"Complete 1-9 run all in the same suit. Fully concealed = 20 pts.",
    groups:[{label:"1-2-3",tiles:[{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3}]},{label:"4-5-6",tiles:[{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6}]},{label:"7-8-9",tiles:[{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}]},{label:"sheung",tiles:[{suit:"pin",n:3},{suit:"pin",n:4},{suit:"pin",n:5}]},{label:"sheung",tiles:[{suit:"man",n:6},{suit:"man",n:7},{suit:"man",n:8}]},{label:"pair",tiles:[{suit:"bam",n:5},{suit:"bam",n:5}]}]},
  { name:"Sister Sheungs (2 sets)", pts:5, cat:"sisters", desc:"Two sheungs with the same numbers but different suits.",
    groups:[{label:"678 pin",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"678 man",tiles:[{suit:"man",n:6},{suit:"man",n:7},{suit:"man",n:8}]},{label:"sheung",tiles:[{suit:"bam",n:2},{suit:"bam",n:3},{suit:"bam",n:4}]},{label:"sheung",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"sheung",tiles:[{suit:"man",n:3},{suit:"man",n:4},{suit:"man",n:5}]},{label:"pair",tiles:[{suit:"bam",n:9},{suit:"bam",n:9}]}]},
  { name:"Sister Sheungs (5 sets)", pts:50, cat:"sisters", desc:"ALL five melds are the same sheung in different suits. Very rare!",
    groups:[{label:"678 bam",tiles:[{suit:"bam",n:6},{suit:"bam",n:7},{suit:"bam",n:8}]},{label:"678 pin",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"678 man",tiles:[{suit:"man",n:6},{suit:"man",n:7},{suit:"man",n:8}]},{label:"678 bam",tiles:[{suit:"bam",n:6},{suit:"bam",n:7},{suit:"bam",n:8}]},{label:"678 pin",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"pair",tiles:[{suit:"bam",n:1},{suit:"bam",n:1}]}]},
  { name:"All Pong Hand", pts:25, cat:"pong", desc:"All 5 melds are Pongs (triplets). No sheungs allowed.",
    groups:[{label:"pong",tiles:[{suit:"man",n:3},{suit:"man",n:3},{suit:"man",n:3}]},{label:"pong",tiles:[{suit:"pin",n:7},{suit:"pin",n:7},{suit:"pin",n:7}]},{label:"pong",tiles:[{suit:"bam",n:2},{suit:"bam",n:2},{suit:"bam",n:2}]},{label:"pong",tiles:[{suit:"man",n:9},{suit:"man",n:9},{suit:"man",n:9}]},{label:"pong",tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"}]},{label:"pair",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"}]}]},
  { name:"Little Dragon (小三元)", pts:20, cat:"dragon_hon", desc:"Two dragon pongs + one dragon pair.",
    groups:[{label:"pong 發 +2",tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"}]},{label:"pong 中 +2",tiles:[{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"}]},{label:"sheung",tiles:[{suit:"man",n:3},{suit:"man",n:4},{suit:"man",n:5}]},{label:"sheung",tiles:[{suit:"bam",n:6},{suit:"bam",n:7},{suit:"bam",n:8}]},{label:"sheung",tiles:[{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4}]},{label:"pair 白",tiles:[{suit:"dragon",n:"W"},{suit:"dragon",n:"W"}]}]},
  { name:"Big Dragon (大三元)", pts:40, cat:"dragon_hon", desc:"All three dragon pongs. Plus 2 pts each = 6 pts dragon bonus.",
    groups:[{label:"pong 發 +2",tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"}]},{label:"pong 中 +2",tiles:[{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"}]},{label:"pong 白 +2",tiles:[{suit:"dragon",n:"W"},{suit:"dragon",n:"W"},{suit:"dragon",n:"W"}]},{label:"sheung",tiles:[{suit:"man",n:3},{suit:"man",n:4},{suit:"man",n:5}]},{label:"sheung",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"pair",tiles:[{suit:"bam",n:4},{suit:"bam",n:4}]}]},
  { name:"Little 4 Winds (小四喜)", pts:60, cat:"wind_hon", desc:"Three wind pongs + one wind pair.",
    groups:[{label:"pong 東 +1",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"}]},{label:"pong 南 +1",tiles:[{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"}]},{label:"pong 西 +1",tiles:[{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"W"}]},{label:"sheung",tiles:[{suit:"man",n:2},{suit:"man",n:3},{suit:"man",n:4}]},{label:"sheung",tiles:[{suit:"bam",n:5},{suit:"bam",n:6},{suit:"bam",n:7}]},{label:"pair 北",tiles:[{suit:"wind",n:"N"},{suit:"wind",n:"N"}]}]},
  { name:"Big 4 Winds (大四喜)", pts:80, cat:"wind_hon", desc:"All four wind pongs. The biggest wind hand.",
    groups:[{label:"pong 東",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"}]},{label:"pong 南",tiles:[{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"}]},{label:"pong 西",tiles:[{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"W"}]},{label:"pong 北",tiles:[{suit:"wind",n:"N"},{suit:"wind",n:"N"},{suit:"wind",n:"N"}]},{label:"sheung",tiles:[{suit:"man",n:5},{suit:"man",n:6},{suit:"man",n:7}]},{label:"pair",tiles:[{suit:"dragon",n:"R"},{suit:"dragon",n:"R"}]}]},
  { name:"Pure Suit (清一色)", pts:90, cat:"suit", desc:"All tiles in one suit only. No winds, no dragons, no flowers.",
    groups:[{label:"sheung pin",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"pong pin",tiles:[{suit:"pin",n:5},{suit:"pin",n:5},{suit:"pin",n:5}]},{label:"sheung pin",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"sheung pin",tiles:[{suit:"pin",n:3},{suit:"pin",n:4},{suit:"pin",n:5}]},{label:"sheung pin",tiles:[{suit:"pin",n:7},{suit:"pin",n:8},{suit:"pin",n:9}]},{label:"pair",tiles:[{suit:"pin",n:2},{suit:"pin",n:2}]}]},
  { name:"Semi Pure (半色)", pts:30, cat:"suit", desc:"One suit + honour tiles (winds/dragons). Add 30 pts on top of hand.",
    groups:[{label:"sheung bam",tiles:[{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3}]},{label:"pong bam",tiles:[{suit:"bam",n:5},{suit:"bam",n:5},{suit:"bam",n:5}]},{label:"sheung bam",tiles:[{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}]},{label:"pong 發 +2",tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"}]},{label:"sheung bam",tiles:[{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6}]},{label:"pair wind",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"}]}]},
  { name:"Nico Nico (7 pairs + pong)", pts:40, cat:"special", desc:"7 pairs + 1 pong. Fully concealed. All tiles self-drawn except mahjong tile. No Closing allowed.",
    groups:[{label:"7 pairs",tiles:[{suit:"man",n:2},{suit:"man",n:2},{suit:"pin",n:4},{suit:"pin",n:4},{suit:"bam",n:6},{suit:"bam",n:6},{suit:"man",n:8},{suit:"man",n:8},{suit:"pin",n:1},{suit:"pin",n:1},{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"dragon",n:"W"},{suit:"dragon",n:"W"}]},{label:"pong",tiles:[{suit:"bam",n:9},{suit:"bam",n:9},{suit:"bam",n:9}]}]},
  { name:"13 Orphans", pts:90, cat:"special", desc:"1&9 all suits + all winds + all dragons + Pong/Sheung + 1 honour as pair. Fully concealed, no closing.",
    groups:[{label:"terminals",tiles:[{suit:"pin",n:1},{suit:"pin",n:9},{suit:"man",n:1},{suit:"man",n:9},{suit:"bam",n:1},{suit:"bam",n:9}]},{label:"all winds",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"S"},{suit:"wind",n:"W"},{suit:"wind",n:"N"}]},{label:"all dragons",tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"R"},{suit:"dragon",n:"W"}]}]},
  { name:"Jade Hand", pts:20, cat:"special", desc:"Pong of Green Dragons + ALL other tiles must be Bamboo. Add Semi Pure (30 pts) too!",
    groups:[{label:"pong 發",tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"},{suit:"dragon",n:"G"}]},{label:"sheung bam",tiles:[{suit:"bam",n:1},{suit:"bam",n:2},{suit:"bam",n:3}]},{label:"sheung bam",tiles:[{suit:"bam",n:4},{suit:"bam",n:5},{suit:"bam",n:6}]},{label:"pong bam",tiles:[{suit:"bam",n:8},{suit:"bam",n:8},{suit:"bam",n:8}]},{label:"sheung bam",tiles:[{suit:"bam",n:7},{suit:"bam",n:8},{suit:"bam",n:9}]},{label:"pair bam",tiles:[{suit:"bam",n:2},{suit:"bam",n:2}]}]},
  { name:"Ruby Hand", pts:20, cat:"special", desc:"Pong of Red Dragons + ALL other tiles must be Characters. Add Semi Pure (30 pts) too!",
    groups:[{label:"pong 中",tiles:[{suit:"dragon",n:"R"},{suit:"dragon",n:"R"},{suit:"dragon",n:"R"}]},{label:"sheung man",tiles:[{suit:"man",n:1},{suit:"man",n:2},{suit:"man",n:3}]},{label:"sheung man",tiles:[{suit:"man",n:4},{suit:"man",n:5},{suit:"man",n:6}]},{label:"pong man",tiles:[{suit:"man",n:9},{suit:"man",n:9},{suit:"man",n:9}]},{label:"sheung man",tiles:[{suit:"man",n:7},{suit:"man",n:8},{suit:"man",n:9}]},{label:"pair man",tiles:[{suit:"man",n:5},{suit:"man",n:5}]}]},
  { name:"Diamond Hand", pts:20, cat:"special", desc:"Pong of White Dragons + ALL other tiles must be Circles. Add Semi Pure (30 pts) too!",
    groups:[{label:"pong 白",tiles:[{suit:"dragon",n:"W"},{suit:"dragon",n:"W"},{suit:"dragon",n:"W"}]},{label:"sheung pin",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"sheung pin",tiles:[{suit:"pin",n:4},{suit:"pin",n:5},{suit:"pin",n:6}]},{label:"sheung pin",tiles:[{suit:"pin",n:7},{suit:"pin",n:8},{suit:"pin",n:9}]},{label:"pong pin",tiles:[{suit:"pin",n:5},{suit:"pin",n:5},{suit:"pin",n:5}]},{label:"pair pin",tiles:[{suit:"pin",n:2},{suit:"pin",n:2}]}]},
];

const DXB_CATS = [
  {id:"all",label:"All"},{id:"basic",label:"Basic"},{id:"sheung",label:"Sheung"},
  {id:"dragon",label:"Dragon Run"},{id:"sisters",label:"Sisters"},{id:"pong",label:"Pong"},
  {id:"dragon_hon",label:"Dragons"},{id:"wind_hon",label:"Winds"},{id:"suit",label:"Suit"},
  {id:"special",label:"Special"},
];

const TW_HANDS_SHORT = [
  { name:"Self-Draw (自摸)", tai:"1 tai", desc:"Win by drawing tile from wall.",
    groups:[{label:"self pick",tiles:[{suit:"man",n:5},{suit:"man",n:6},{suit:"man",n:7}]},{label:"chow",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"pung",tiles:[{suit:"bam",n:3},{suit:"bam",n:3},{suit:"bam",n:3}]},{label:"chow",tiles:[{suit:"man",n:2},{suit:"man",n:3},{suit:"man",n:4}]},{label:"chow",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"pair",tiles:[{suit:"bam",n:8},{suit:"bam",n:8}]}]},
  { name:"All Pungs (碰碰胡)", tai:"10 tai", desc:"All melds are pungs/kongs.",
    groups:[{label:"pung",tiles:[{suit:"man",n:4},{suit:"man",n:4},{suit:"man",n:4}]},{label:"pung",tiles:[{suit:"pin",n:7},{suit:"pin",n:7},{suit:"pin",n:7}]},{label:"pung",tiles:[{suit:"bam",n:2},{suit:"bam",n:2},{suit:"bam",n:2}]},{label:"pung",tiles:[{suit:"man",n:9},{suit:"man",n:9},{suit:"man",n:9}]},{label:"pung",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"}]},{label:"pair",tiles:[{suit:"dragon",n:"G"},{suit:"dragon",n:"G"}]}]},
  { name:"Full Flush (清一色)", tai:"40 tai", desc:"All tiles one suit, no honours.",
    groups:[{label:"chow",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"chow",tiles:[{suit:"pin",n:4},{suit:"pin",n:5},{suit:"pin",n:6}]},{label:"pung",tiles:[{suit:"pin",n:7},{suit:"pin",n:7},{suit:"pin",n:7}]},{label:"chow",tiles:[{suit:"pin",n:7},{suit:"pin",n:8},{suit:"pin",n:9}]},{label:"chow",tiles:[{suit:"pin",n:2},{suit:"pin",n:3},{suit:"pin",n:4}]},{label:"pair",tiles:[{suit:"pin",n:9},{suit:"pin",n:9}]}]},
  { name:"Big Four Winds (大四喜)", tai:"40 tai", desc:"Pungs of all four winds.",
    groups:[{label:"pung 東",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"E"},{suit:"wind",n:"E"}]},{label:"pung 南",tiles:[{suit:"wind",n:"S"},{suit:"wind",n:"S"},{suit:"wind",n:"S"}]},{label:"pung 西",tiles:[{suit:"wind",n:"W"},{suit:"wind",n:"W"},{suit:"wind",n:"W"}]},{label:"pung 北",tiles:[{suit:"wind",n:"N"},{suit:"wind",n:"N"},{suit:"wind",n:"N"}]},{label:"chow",tiles:[{suit:"man",n:5},{suit:"man",n:6},{suit:"man",n:7}]},{label:"pair",tiles:[{suit:"dragon",n:"R"},{suit:"dragon",n:"R"}]}]},
];

const HK_HANDS_SHORT = [
  { name:"Common Hand (平糊)", faan:"1 faan", desc:"All chows, no pungs.",
    groups:[{label:"chow",tiles:[{suit:"man",n:1},{suit:"man",n:2},{suit:"man",n:3}]},{label:"chow",tiles:[{suit:"pin",n:4},{suit:"pin",n:5},{suit:"pin",n:6}]},{label:"chow",tiles:[{suit:"bam",n:2},{suit:"bam",n:3},{suit:"bam",n:4}]},{label:"chow",tiles:[{suit:"man",n:7},{suit:"man",n:8},{suit:"man",n:9}]},{label:"pair",tiles:[{suit:"pin",n:8},{suit:"pin",n:8}]}]},
  { name:"All One Suit (清一色)", faan:"7 faan", desc:"All tiles in one suit.",
    groups:[{label:"chow",tiles:[{suit:"pin",n:1},{suit:"pin",n:2},{suit:"pin",n:3}]},{label:"pung",tiles:[{suit:"pin",n:5},{suit:"pin",n:5},{suit:"pin",n:5}]},{label:"chow",tiles:[{suit:"pin",n:6},{suit:"pin",n:7},{suit:"pin",n:8}]},{label:"chow",tiles:[{suit:"pin",n:7},{suit:"pin",n:8},{suit:"pin",n:9}]},{label:"pair",tiles:[{suit:"pin",n:2},{suit:"pin",n:2}]}]},
  { name:"Thirteen Orphans (十三么)", faan:"Limit", desc:"One of each terminal and honour.",
    groups:[{label:"terminals",tiles:[{suit:"man",n:1},{suit:"man",n:9},{suit:"pin",n:1},{suit:"pin",n:9},{suit:"bam",n:1},{suit:"bam",n:9}]},{label:"honours",tiles:[{suit:"wind",n:"E"},{suit:"wind",n:"S"},{suit:"wind",n:"W"},{suit:"wind",n:"N"},{suit:"dragon",n:"G"},{suit:"dragon",n:"R"},{suit:"dragon",n:"W"}]}]},
];

const GAME_HANDS = { dubai:DXB_HANDS, taiwanese:TW_HANDS_SHORT, hk:HK_HANDS_SHORT, riichi:[] };
const GAME_CATS = { dubai:DXB_CATS, taiwanese:[{id:"all",label:"All"},{id:"high",label:"High"},{id:"limit",label:"Limit"}], hk:[{id:"all",label:"All"},{id:"limit",label:"Limit"}], riichi:[] };

// ─── PERSISTENCE HELPERS ──────────────────────────────────────────────────────
const STORAGE_KEY = "mahjong_companion_v2";
const REGULARS_KEY = "mahjong_regulars_v1";
const ARCHIVE_KEY = "mahjong_archive_v1";
const AED_KEY = "mahjong_aed_v1";
const WINDS = [
  { id:"E", label:"East",  emoji:"🀀", char:"東" },
  { id:"S", label:"South", emoji:"🀁", char:"南" },
  { id:"W", label:"West",  emoji:"🀂", char:"西" },
  { id:"N", label:"North", emoji:"🀃", char:"北" },
];
const ROUND_WINDS = WINDS;
const PLAYER_COLORS = ["#C8923A","#4A7FA5","#7A5C8C","#5A8A6A"];

const DEFAULT_PLAYERS = [
  {id:1,name:"Player 1",windId:"E",score:0,color:"#C8923A"},
  {id:2,name:"Player 2",windId:"S",score:0,color:"#4A7FA5"},
  {id:3,name:"Player 3",windId:"W",score:0,color:"#7A5C8C"},
  {id:4,name:"Player 4",windId:"N",score:0,color:"#5A8A6A"},
];

function loadState() {
  try { const r=localStorage.getItem(STORAGE_KEY); return r?JSON.parse(r):null; } catch{return null;}
}
function saveState(s) {
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(s));}catch{}
}

function isPlaceholderName(name) {
  return !name || /^Player\s*\d+$/i.test(String(name).trim());
}

function loadRegulars() {
  try {
    const r = JSON.parse(localStorage.getItem(REGULARS_KEY) || "[]");
    return Array.isArray(r) ? r.filter(n => typeof n === "string" && n.trim() && !isPlaceholderName(n)) : [];
  } catch { return []; }
}
function saveRegulars(names) {
  try { localStorage.setItem(REGULARS_KEY, JSON.stringify(names.slice(0, 16))); } catch {}
}
function rememberPlayers(players) {
  const incoming = (players || []).map(p => String(p.name || "").trim()).filter(n => n && !isPlaceholderName(n));
  if (!incoming.length) return;
  const prev = loadRegulars();
  saveRegulars([...incoming, ...prev.filter(n => !incoming.includes(n))]);
}
function playersFromRegulars(count = 4) {
  const names = loadRegulars();
  const n = count === 3 ? 3 : 4;
  return DEFAULT_PLAYERS.slice(0, n).map((p, i) => ({
    ...p,
    name: names[i] || p.name,
    windId: WINDS[i].id,
  }));
}

function loadArchive() {
  try {
    const r = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]");
    return Array.isArray(r) ? r : [];
  } catch { return []; }
}
function saveArchive(games) {
  try { localStorage.setItem(ARCHIVE_KEY, JSON.stringify((games || []).slice(0, 30))); } catch {}
}
function loadAed() {
  try { return localStorage.getItem(AED_KEY) || ""; } catch { return ""; }
}
function saveAed(v) {
  try { localStorage.setItem(AED_KEY, String(v ?? "")); } catch {}
}
function archiveNight({ players, round, roundHistory, roundWind, dealerStreak, bank }) {
  const snapshot = {
    id: Date.now(),
    endedAt: new Date().toISOString(),
    players: (players || []).map(p => ({ id: p.id, name: p.name, score: p.score, color: p.color, windId: p.windId })),
    rounds: (roundHistory || []).length,
    lastRound: round,
    roundWind,
    dealerStreak: dealerStreak || 0,
    bank: bank || 0,
    history: (roundHistory || []).map(h => ({
      id: h.id, type: h.type, round: h.round, label: h.label,
      winnerId: h.winnerId, entries: h.entries,
    })),
  };
  saveArchive([snapshot, ...loadArchive().filter(g => g.id !== snapshot.id)]);
  rememberPlayers(players);
  return snapshot;
}

function minimizeTransfers(players) {
  const debtors = [];
  const creditors = [];
  (players || []).forEach(p => {
    const score = Number(p.score) || 0;
    if (score < 0) debtors.push({ ...p, left: -score });
    else if (score > 0) creditors.push({ ...p, left: score });
  });
  const transfers = [];
  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].left, creditors[j].left);
    if (pay > 0) {
      transfers.push({
        fromId: debtors[i].id, toId: creditors[j].id,
        fromName: debtors[i].name, toName: creditors[j].name,
        amount: pay,
      });
      debtors[i].left -= pay;
      creditors[j].left -= pay;
    }
    if (debtors[i].left <= 0) i += 1;
    if (creditors[j].left <= 0) j += 1;
  }
  return transfers;
}

function historyLabel(r) {
  if (!r) return "Hand";
  if (r.type === "draw") return r.bankAdd ? `Draw · bank +${r.bankAdd}` : "Draw · no win";
  if (r.bankTaken) return `Win · bank +${r.bankTaken}`;
  if (r.type === "false_mj") return "False Mahjong";
  if (r.type === "chase") return r.chaseKind === "suit" ? "Chasing suit" : "Chasing wind/dragon";
  if (r.type === "gong") return "Concealed Gong";
  if (r.type === "flower") {
    return r.flowerKind === "same" ? "Flowers · same colour" : "Flowers · mixed";
  }
  if (r.type === "adjust") return "Manual adjust";
  if (r.winnerIds?.length > 1) return `Win · ${r.winnerIds.length} winners`;
  if (r.winnerId) return "Win";
  return "Hand";
}

function formatEndedAt(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })
      + " · " + d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  } catch { return ""; }
}

const WIND_DISC = {
  E: { bg: "#1C1916", fg: "#F5E6C8", ring: "#C8923A" },
  S: { bg: "#16324A", fg: "#D6EEF8", ring: "#4A7FA5" },
  W: { bg: "#3A2A22", fg: "#F0E4D8", ring: "#8B6B4A" },
  N: { bg: "#1A3320", fg: "#D8F0DC", ring: "#5A8A6A" },
};

function WindDisc({ windId = "E", size = 56 }) {
  const w = WINDS.find(x => x.id === windId) || WINDS[0];
  const t = WIND_DISC[w.id] || WIND_DISC.E;
  return (
    <div className="mj-wind-disc" style={{
      width: size, height: size, background: t.bg, color: t.fg,
      boxShadow: `0 0 0 3px ${t.ring}33, 0 8px 20px rgba(20,18,16,0.12)`,
    }}>
      <div style={{fontSize: size * 0.36, fontWeight: 900, lineHeight: 1}}>{w.id}</div>
      <div style={{fontSize: size * 0.2, fontWeight: 700, opacity: 0.8, marginTop: 1}}>{w.char}</div>
    </div>
  );
}

function NavIcon({ name, on }) {
  const c = on ? "var(--mj-ink)" : "var(--mj-muted)";
  if (name === "track") return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/>
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>
    </svg>
  );
  if (name === "score") return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="8"/>
      <path d="M12 8v8M8 12h8"/>
    </svg>
  );
  if (name === "hands") return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <path d="M7 4.5h8.5A2.5 2.5 0 0 1 18 7v12.5H8.5A1.5 1.5 0 0 1 7 18V4.5z"/>
      <path d="M7 18a1.5 1.5 0 0 0-1.5 1.5H18"/>
    </svg>
  );
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="8" r="3.2"/>
      <path d="M5.5 19c1.2-3 3.4-4.5 6.5-4.5s5.3 1.5 6.5 4.5"/>
    </svg>
  );
}

function BottomNav({ tabs, active, onChange }) {
  return (
    <nav className="mj-bottom-nav">
      {tabs.map(t => (
        <button key={t.id} className={active === t.id ? "on" : ""} onClick={() => onChange(t.id)}>
          <NavIcon name={t.icon} on={active === t.id}/>
          {t.label}
        </button>
      ))}
    </nav>
  );
}

function AppTopBar({ roundWind, round, dealer, dealerStreak, bank, live, right }) {
  const w = WINDS.find(x => x.id === roundWind) || WINDS[0];
  return (
    <div className="mj-topbar">
      <WindDisc windId={roundWind} size={54}/>
      <div style={{flex: 1, minWidth: 0}}>
        <div className="mj-kicker">{w.label} round{live ? " · live" : ""}</div>
        <div className="mj-title">Hand {round}</div>
        <div className="mj-meta">
          {dealer?.name || "Dealer"} deals
          {dealerStreak > 0 ? ` · 連莊 ×${dealerStreak}` : ""}
          {bank > 0 ? ` · Bank ${bank}` : ""}
        </div>
      </div>
      {right}
    </div>
  );
}

function TrackPlayerCard({
  player, isDealer, isRoundWind, dealerStreak,
  editing, onEdit, onNameChange, onNameBlur, readOnly,
}) {
  const w = WINDS.find(x => x.id === player.windId) || WINDS[0];
  const scoreColor = player.score > 0 ? "#2F7D4A" : player.score < 0 ? "#C23B3B" : "var(--mj-muted)";
  return (
    <div className={`mj-seat-card${isDealer ? " dealer" : ""}`}>
      <div className="mj-seat-wind" style={{background: player.color, color: "#141210"}}>
        <div className="mj-seat-letter">{w.id}</div>
        <div className="mj-seat-char">{w.char}</div>
      </div>
      <div className="mj-seat-body">
        <div style={{flex: 1, minWidth: 0}}>
          {editing ? (
            <input autoFocus value={player.name}
              onChange={e => onNameChange(e.target.value)}
              onBlur={onNameBlur}
              onKeyDown={e => e.key === "Enter" && onNameBlur()}
              style={{width: "100%", background: "transparent", border: "none",
                borderBottom: `1.5px solid ${player.color}`, color: "var(--mj-ink)",
                fontSize: 16, fontWeight: 700, outline: "none", fontFamily: "inherit"}}/>
          ) : (
            <div onClick={readOnly ? undefined : onEdit}
              style={{fontSize: 16, fontWeight: 750, color: "var(--mj-ink)", cursor: readOnly ? "default" : "pointer",
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"}}>
              {player.name}
            </div>
          )}
          <div style={{display: "flex", gap: 6, flexWrap: "wrap", marginTop: 5}}>
            <span style={{fontSize: 11, fontWeight: 700, color: player.color}}>{w.label}</span>
            {isDealer && (
              <span style={{fontSize: 10, fontWeight: 800, color: "#7A4E0E",
                background: "rgba(245,201,122,0.22)", padding: "1px 6px", borderRadius: 6}}>
                {dealerStreak > 0 ? `Dealer · 連莊 ×${dealerStreak}` : "Dealer"}
              </span>
            )}
            {isRoundWind && !isDealer && (
              <span style={{fontSize: 10, fontWeight: 700, color: "#7A4E0E",
                background: "rgba(183,121,31,0.12)", padding: "1px 6px", borderRadius: 6}}>+1 wind</span>
            )}
          </div>
        </div>
        <div className="mj-seat-score" style={{color: scoreColor}}>
          {player.score > 0 ? "+" : ""}{player.score}
        </div>
      </div>
    </div>
  );
}

function HandHistoryList({ history, players, accent }) {
  if (!history?.length) return null;
  return (
    <div>
      <div className="mj-section-label">History · {history.length} hand{history.length !== 1 ? "s" : ""}</div>
      {[...history].reverse().map((r, i) => {
        const winner = players.find(p => p.id === r.winnerId);
        return (
          <div key={r.id || `${r.type || "h"}-${r.round}-${i}`} className="mj-card"
            style={{padding: "10px 14px", marginBottom: 8}}>
            <div style={{display: "flex", justifyContent: "space-between", marginBottom: 5}}>
              <div style={{fontSize: 12, color: "var(--mj-muted)"}}>Hand {r.round} · {historyLabel(r)}</div>
              {winner && <div style={{fontSize: 12, color: accent, fontWeight: 700}}>{winner.name}</div>}
            </div>
            <div style={{display: "flex", gap: 12, flexWrap: "wrap"}}>
              {(r.entries || []).map(e => (
                <span key={e.pid} style={{fontSize: 13,
                  color: e.delta > 0 ? "#2F7D4A" : e.delta < 0 ? "#C23B3B" : "var(--mj-muted)"}}>
                  {e.name}: {e.delta > 0 ? "+" : ""}{e.delta}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PastNightsList() {
  const [archive, setArchive] = useState(() => loadArchive());
  const [openPastId, setOpenPastId] = useState(null);
  if (!archive.length) {
    return (
      <div style={{textAlign: "center", padding: "18px 12px", color: "var(--mj-muted)", fontSize: 13}}>
        Finished nights show up here after you tap Finish.
      </div>
    );
  }
  return archive.map(g => {
    const open = openPastId === g.id;
    const ranked = [...(g.players || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
    const winner = ranked[0];
    return (
      <div key={g.id} className="mj-card" style={{marginBottom: 8, overflow: "hidden"}}>
        <button onClick={() => setOpenPastId(open ? null : g.id)}
          style={{width: "100%", padding: "12px 14px", background: "none", border: "none",
            cursor: "pointer", textAlign: "left", display: "flex", justifyContent: "space-between", gap: 10}}>
          <div>
            <div style={{fontSize: 13, fontWeight: 700, color: "var(--mj-ink)"}}>{formatEndedAt(g.endedAt)}</div>
            <div style={{fontSize: 12, color: "var(--mj-muted)", marginTop: 2}}>
              {g.rounds || 0} hand{(g.rounds || 0) !== 1 ? "s" : ""}
              {winner ? ` · ${winner.name} ${winner.score > 0 ? "+" : ""}${winner.score}` : ""}
            </div>
          </div>
          <span style={{color: "var(--mj-muted)", fontSize: 12}}>{open ? "▲" : "▼"}</span>
        </button>
        {open && (
          <div style={{padding: "0 14px 12px"}}>
            {ranked.map(p => (
              <div key={p.id} style={{display: "flex", justifyContent: "space-between", padding: "4px 0"}}>
                <span style={{fontSize: 13, color: "var(--mj-muted)"}}>{p.name}</span>
                <span style={{fontSize: 13, fontWeight: 700, color: p.score > 0 ? "#2F7D4A" : p.score < 0 ? "#C23B3B" : "var(--mj-muted)"}}>
                  {p.score > 0 ? "+" : ""}{p.score}
                </span>
              </div>
            ))}
            <button onClick={() => {
              const next = loadArchive().filter(x => x.id !== g.id);
              saveArchive(next);
              setArchive(next);
            }}
              style={{marginTop: 8, background: "none", border: "none", color: "#C23B3B",
                fontSize: 12, cursor: "pointer", padding: 0}}>
              Delete this night
            </button>
          </div>
        )}
      </div>
    );
  });
}

function HandsWiki({ game, allHands, cats, filteredHands, handFilter, setHandFilter, expandedHand, setExpandedHand, isDXB }) {
  return (
    <div>
      <div className="mj-section-label">{game.name} · {allHands.length} hands</div>
      <div className="no-scrollbar" style={{display: "flex", gap: 6, overflowX: "auto", paddingBottom: 8, marginBottom: 14}}>
        {cats.map(f => (
          <button key={f.id} onClick={() => { setHandFilter(f.id); setExpandedHand(null); }}
            style={{flexShrink: 0, padding: "6px 12px", borderRadius: 20,
              background: handFilter === f.id ? game.color : "transparent",
              border: `0.5px solid ${handFilter === f.id ? game.color : "var(--mj-line)"}`,
              color: handFilter === f.id ? "#141210" : "var(--mj-muted)",
              fontSize: 12, fontWeight: 650, cursor: "pointer", whiteSpace: "nowrap"}}>
            {f.label}
          </button>
        ))}
      </div>
      {filteredHands.map((h, i) => {
        const expanded = expandedHand === i;
        const val = h.pts ?? h.faan ?? h.tai;
        const lim = String(val || "").toLowerCase().includes("limit") || Number(val) >= 40;
        return (
          <div key={i} className="mj-card" style={{marginBottom: 10, overflow: "hidden",
            borderColor: lim ? `${game.color}60` : undefined}}>
            <div onClick={() => setExpandedHand(expanded ? null : i)}
              style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                padding: "13px 14px", cursor: "pointer"}}>
              <div style={{flex: 1, marginRight: 10}}>
                <div style={{fontSize: 14, fontWeight: 650, color: "var(--mj-ink)"}}>{h.name}</div>
              </div>
              <div style={{display: "flex", alignItems: "center", gap: 8, flexShrink: 0}}>
                <div style={{background: lim ? `${game.color}30` : "#F4F0E8",
                  border: `0.5px solid ${lim ? game.color : "var(--mj-line)"}`,
                  borderRadius: 8, padding: "4px 12px", minWidth: 40, textAlign: "center"}}>
                  <div style={{fontSize: 14, fontWeight: 700, color: game.accent}}>
                    {val}{isDXB && typeof val === "number" ? " pts" : ""}
                  </div>
                </div>
                <span style={{fontSize: 14, color: "var(--mj-muted)"}}>{expanded ? "▲" : "▼"}</span>
              </div>
            </div>
            <div style={{padding: "0 14px 10px", fontSize: 12, color: "var(--mj-muted)", lineHeight: 1.5}}>{h.desc}</div>
            {expanded && h.groups && h.groups.length > 0 && (
              <div style={{borderTop: "0.5px solid var(--mj-line)"}}>
                <div style={{padding: "8px 14px 2px", fontSize: 10, color: "var(--mj-muted)",
                  letterSpacing: 1, textTransform: "uppercase"}}>Example hand</div>
                <HandDiagram groups={h.groups} accentColor={game.color} tileSize={40}/>
                <div style={{height: 12}}/>
              </div>
            )}
          </div>
        );
      })}
      {filteredHands.length === 0 && <div style={{textAlign: "center", padding: 40, color: "var(--mj-muted)"}}>No hands for this filter.</div>}
    </div>
  );
}

function RulesRef({ game, note }) {
  return (
    <div>
      <div className="mj-section-label">Dubai scoring</div>
      <div style={{background: `${game.color}15`, border: `0.5px solid ${game.color}40`,
        borderRadius: 12, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: game.accent, lineHeight: 1.6}}>
        {note || "Points add up. Draw pays 5 each into the Bank and East moves; the next Self Pick takes the Bank. False Mahjong pays 25 to each other player."}
      </div>
      {DXB_REF.map((sec, si) => (
        <div key={si} style={{marginBottom: 16}}>
          <div style={{fontSize: 11, color: game.color, letterSpacing: 1.5, textTransform: "uppercase",
            fontWeight: 700, marginBottom: 8}}>{sec.section}</div>
          {sec.items.map((item, ii) => (
            <div key={ii} style={{display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "8px 12px", background: ii % 2 === 0 ? "#FFFFFF" : "#F4F0E8", borderRadius: 8, marginBottom: 2}}>
              <span style={{fontSize: 13, color: "var(--mj-muted)", flex: 1, paddingRight: 10}}>{item.name}</span>
              <span style={{fontSize: 14, fontWeight: 700,
                color: Number(item.pts) < 0 ? "#C23B3B" : game.accent, flexShrink: 0, minWidth: 40, textAlign: "right"}}>
                {Number(item.pts) > 0 ? "+" : ""}{item.pts}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function WikiPanel(props) {
  const [section, setSection] = useState("hands");
  return (
    <div>
      <div className="mj-segment">
        <button className={section === "hands" ? "on" : ""} onClick={() => setSection("hands")}>Hands</button>
        <button className={section === "rules" ? "on" : ""} onClick={() => setSection("rules")}>How to</button>
      </div>
      {section === "hands" ? <HandsWiki {...props}/> : <RulesRef game={props.game}/>}
    </div>
  );
}

function tableExceptionMeta(type) {
  if (type === "draw") return {
    title: "Draw / wall out",
    blurb: `No one won. Each player pays ${DXB_SCORE.draw_bank} into the Bank. The Bank sits until someone Self Picks — that player takes it all and the Bank resets. East passes the deal.`,
    confirm: "Confirm draw · pay the Bank · East moves",
  };
  if (type === "false_mj") return {
    title: "False Mahjong",
    blurb: `Who called it? They pay ${DXB_SCORE.false_mahjong} pts to each of the other players. The hand ends and the dealer stays.`,
    confirm: `Confirm −${DXB_SCORE.false_mahjong} each · dealer stays`,
  };
  if (type === "chase") return {
    title: "Chasing",
    blurb: "Mid-hand penalty. Seats and the round stay as they are.",
    confirm: "Confirm chase",
  };
  if (type === "gong") return {
    title: "Collect concealed Gong",
    blurb: `Concealed Gong collects ${DXB_SCORE.concealed_gong_collect} pts from each of the other players, immediately. Open Gong waits until the winning hand.`,
    confirm: `Confirm collect ${DXB_SCORE.concealed_gong_collect} from each`,
  };
  if (type === "flower") return {
    title: "Collect Flowers",
    blurb: `Flower bonus collected from each other player, immediately. Same-colour flowers = ${DXB_SCORE.flower_collect_same_color} pts from each player, mixed flowers = ${DXB_SCORE.flower_collect_mixed} pts from each player.`,
    confirm: "Confirm flower collect",
  };
  return { title: "Table action", blurb: "", confirm: "Confirm" };
}

function buildExceptionLedger(type, draft, players, bank = 0) {
  const empty = { ready: false, type, deltas: {}, payments: [], bumpRound: false, keepEast: false, extra: {} };
  if (type === "draw") {
    const amt = DXB_SCORE.draw_bank;
    const pot = amt * players.length;
    return {
      ready: true, type,
      deltas: Object.fromEntries(players.map(p => [p.id, -amt])),
      payments: players.map(p => ({ fromId: p.id, toId: "_bank", amount: amt })),
      bumpRound: true, keepEast: false,
      extra: { bankAdd: pot, bankBefore: bank, bankAfter: bank + pot },
    };
  }
  if (type === "false_mj") {
    const who = draft.whoId;
    if (!who) return empty;
    const others = players.filter(p => p.id !== who);
    const amt = DXB_SCORE.false_mahjong;
    const deltas = { [who]: -amt * others.length };
    const payments = others.map(p => {
      deltas[p.id] = amt;
      return { fromId: who, toId: p.id, amount: amt };
    });
    return { ready: true, type, deltas, payments, bumpRound: true, keepEast: true, extra: { offenderId: who } };
  }
  if (type === "chase") {
    const { whoId, payeeId, chaseKind } = draft;
    if (!whoId || !payeeId || !chaseKind) return empty;
    const amt = chaseKind === "suit" ? DXB_SCORE.chasing_suit : DXB_SCORE.chasing_wind_dragon;
    return {
      ready: true, type,
      deltas: { [whoId]: -amt, [payeeId]: amt },
      payments: [{ fromId: whoId, toId: payeeId, amount: amt }],
      bumpRound: false, keepEast: false,
      extra: { offenderId: whoId, payeeId, chaseKind },
    };
  }
  if (type === "gong") {
    const who = draft.whoId;
    if (!who) return empty;
    const amt = DXB_SCORE.concealed_gong_collect;
    const deltas = {};
    const payments = [];
    players.forEach(p => {
      if (p.id === who) deltas[p.id] = amt * (players.length - 1);
      else {
        deltas[p.id] = -amt;
        payments.push({ fromId: p.id, toId: who, amount: amt });
      }
    });
    return { ready: true, type, deltas, payments, bumpRound: false, keepEast: false, extra: { gongerId: who } };
  }
  if (type === "flower") {
    const who = draft.whoId;
    const kind = draft.flowerKind; // "same" | "mixed"
    if (!who || !kind) return empty;
    // Flat bonus from EACH other player (not multiplied by flower count)
    const amt = kind === "same" ? DXB_SCORE.flower_collect_same_color : DXB_SCORE.flower_collect_mixed;
    const deltas = {};
    const payments = [];
    players.forEach(p => {
      if (p.id === who) deltas[p.id] = amt * (players.length - 1);
      else {
        deltas[p.id] = -amt;
        payments.push({ fromId: p.id, toId: who, amount: amt });
      }
    });
    return { ready: true, type, deltas, payments, bumpRound: false, keepEast: false, extra: { flowerHolderId: who, flowerKind: kind, perPlayer: amt } };
  }
  return empty;
}

function ExceptionPaymentPreview({ players, ledger, game }) {
  const WEMOJI = {E:"🀀",S:"🀁",W:"🀂",N:"🀃"};
  return (
    <div style={{marginTop:14,paddingTop:12,borderTop:"0.5px solid var(--mj-line)"}}>
      <div style={{fontSize:13,fontWeight:700,color:game.accent,marginBottom:10}}>Payment breakdown</div>
      {ledger.payments.length === 0 ? (
        <div style={{fontSize:13,color:"var(--mj-muted)",marginBottom:8}}>No points move. Hand count goes up. East stays.</div>
      ) : ledger.payments.map((pay,i) => {
        const from = players.find(p => p.id === pay.fromId);
        const to = players.find(p => p.id === pay.toId);
        const toBank = pay.toId === "_bank";
        if (!from || (!to && !toBank)) return null;
        return (
          <div key={i} style={{display:"flex",alignItems:"center",gap:10,
            padding:"9px 0",borderBottom:"0.5px solid var(--mj-line)"}}>
            <div style={{flex:1}}>
              <span style={{fontSize:13,color:"#C23B3B",fontWeight:600}}>{WEMOJI[from.windId]} {from.name}</span>
              <span style={{fontSize:13,color:"var(--mj-muted)"}}> → </span>
              <span style={{fontSize:13,color:"#2F7D4A",fontWeight:600}}>{toBank ? "Bank" : `${WEMOJI[to.windId]} ${to.name}`}</span>
            </div>
            <div style={{fontSize:18,fontWeight:900,color:game.accent,flexShrink:0}}>{pay.amount} pts</div>
          </div>
        );
      })}
      {ledger.extra?.bankAdd > 0 && (
        <div style={{margin:"10px 0 4px",padding:"10px 12px",borderRadius:12,background:"#FFF6E5",
          border:"1px solid rgba(183,121,31,0.25)",fontSize:13,color:"#8A5A12",fontWeight:600}}>
          Bank {ledger.extra.bankBefore || 0} → {ledger.extra.bankAfter} · next Self Pick takes it
        </div>
      )}
      <div style={{marginTop:8}}>
        {players.map(p => {
          const d = Number(ledger.deltas[p.id] || 0);
          if (d === 0) return null;
          return (
            <div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"3px 0"}}>
              <span style={{fontSize:12,color:"var(--mj-muted)"}}>{p.name}</span>
              <span style={{fontSize:13,fontWeight:700,color:d>0?"#8FBC8F":"#E05050"}}>{d>0?"+":""}{d}</span>
            </div>
          );
        })}
      </div>
      {ledger.keepEast && (
        <div style={{marginTop:10,padding:"8px 12px",borderRadius:8,
          background:"rgba(245,201,122,0.1)",border:"0.5px solid rgba(245,201,122,0.3)",
          fontSize:12,color:"#7A4E0E"}}>
          🎴 East stays — dealer keeps the deal, 連莊 streak +1
        </div>
      )}
      {!ledger.keepEast && ledger.bumpRound && (
        <div style={{marginTop:10,padding:"8px 12px",borderRadius:8,
          background:"rgba(100,180,100,0.1)",border:"0.5px solid rgba(100,180,100,0.3)",
          fontSize:12,color:"#2F7D4A"}}>
          🔄 Dealer passes — East moves to the next seat
        </div>
      )}
      {!ledger.keepEast && !ledger.bumpRound && (
        <div style={{marginTop:10,padding:"8px 12px",borderRadius:8,
          background:"rgba(100,180,100,0.1)",border:"0.5px solid rgba(100,180,100,0.3)",
          fontSize:12,color:"#8FBC8F"}}>
          Mid-hand — seats and the round stay as they are
        </div>
      )}
    </div>
  );
}

function TableExceptionPanel({ type, draft, setDraft, players, game, onConfirm, onCancel, bank = 0 }) {
  const meta = tableExceptionMeta(type);
  const ledger = buildExceptionLedger(type, draft, players, bank);
  return (
    <div className="mj-card" style={{padding:18}}>
      <div style={{fontSize:15,fontWeight:800,color:"var(--mj-ink)",marginBottom:6}}>{meta.title}</div>
      <div style={{fontSize:13,color:"var(--mj-muted)",lineHeight:1.5,marginBottom:12}}>{meta.blurb}</div>

      {type === "false_mj" && (
        <>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:7}}>Who</div>
          <PlayerPickRow players={players} selectedId={draft.whoId} onPick={id=>setDraft(d=>({...d,whoId:id}))}/>
        </>
      )}

      {type === "chase" && (
        <>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:7}}>Who chased</div>
          <PlayerPickRow players={players} selectedId={draft.whoId}
            onPick={id=>setDraft(d=>({...d,whoId:id,payeeId:d.payeeId===id?null:d.payeeId}))}/>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",margin:"12px 0 7px"}}>What did they chase</div>
          <div style={{display:"flex",gap:8}}>
            {[
              {id:"wind_dragon", label:`Wind / dragon −${DXB_SCORE.chasing_wind_dragon}`},
              {id:"suit", label:`Suit −${DXB_SCORE.chasing_suit}`},
            ].map(k=>(
              <button key={k.id} type="button" onClick={()=>setDraft(d=>({...d,chaseKind:k.id}))}
                style={{flex:1,padding:"10px 8px",borderRadius:10,cursor:"pointer",
                  border:`1.5px solid ${draft.chaseKind===k.id?game.color:"var(--mj-line)"}`,
                  background:draft.chaseKind===k.id?`${game.color}20`:"transparent",
                  color:draft.chaseKind===k.id?game.accent:"var(--mj-muted)",
                  fontSize:12,fontWeight:700}}>
                {k.label}
              </button>
            ))}
          </div>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",margin:"12px 0 7px"}}>Who do they pay</div>
          <PlayerPickRow players={players} selectedId={draft.payeeId} excludeId={draft.whoId}
            onPick={id=>setDraft(d=>({...d,payeeId:id}))}/>
        </>
      )}

      {type === "gong" && (
        <>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:7}}>Who declared it</div>
          <PlayerPickRow players={players} selectedId={draft.whoId} onPick={id=>setDraft(d=>({...d,whoId:id}))}/>
        </>
      )}

      {type === "flower" && (
        <>
          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:7}}>Who has the flowers</div>
          <PlayerPickRow players={players} selectedId={draft.whoId} onPick={id=>setDraft(d=>({...d,whoId:id}))}/>

          <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",margin:"12px 0 7px"}}>Flower type</div>
          <div style={{display:"flex",gap:8}}>
            {[
              {id:"same", label:`Same colour · +${DXB_SCORE.flower_collect_same_color} per player`},
              {id:"mixed", label:`Mixed · +${DXB_SCORE.flower_collect_mixed} per player`},
            ].map(k=>(
              <button key={k.id} type="button" onClick={()=>setDraft(d=>({...d,flowerKind:k.id}))}
                style={{flex:1,padding:"10px 8px",borderRadius:10,cursor:"pointer",
                  border:`1.5px solid ${draft.flowerKind===k.id?game.color:"var(--mj-line)"}`,
                  background:draft.flowerKind===k.id?`${game.color}20`:"transparent",
                  color:draft.flowerKind===k.id?game.accent:"var(--mj-muted)",
                  fontSize:12,fontWeight:700}}>
                {k.label}
              </button>
            ))}
          </div>
        </>
      )}

      {ledger.ready && <ExceptionPaymentPreview players={players} ledger={ledger} game={game}/>}

      <button onClick={()=>onConfirm(ledger)} disabled={!ledger.ready}
        style={{width:"100%",marginTop:14,padding:12,background:game.color,border:"none",borderRadius:10,
          color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:ledger.ready?"pointer":"default",
          opacity:ledger.ready?1:0.45}}>
        {meta.confirm}
      </button>
      <button type="button" onClick={onCancel}
        style={{marginTop:8,width:"100%",padding:8,background:"none",border:"0.5px solid var(--mj-line)",
          borderRadius:10,color:"var(--mj-muted)",fontSize:12,cursor:"pointer"}}>
        Cancel
      </button>
    </div>
  );
}

function PlayerPickRow({ players, selectedId, onPick, excludeId }) {
  return (
    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
      {players.filter(p => p.id !== excludeId).map(p => {
        const WEMOJI = {E:"🀀",S:"🀁",W:"🀂",N:"🀃"};
        const sel = selectedId === p.id;
        return (
          <button key={p.id} type="button" onClick={() => onPick(p.id)}
            style={{padding:"7px 12px",borderRadius:20,
              border:`1.5px solid ${sel?p.color:"var(--mj-line)"}`,
              background:sel?`${p.color}25`:"transparent",
              cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
            <span style={{fontSize:13}}>{WEMOJI[p.windId]||"🀀"}</span>
            <span style={{fontSize:12,fontWeight:700,color:sel?p.color:"var(--mj-muted)"}}>{p.name}</span>
          </button>
        );
      })}
    </div>
  );
}

async function shareSettlementImage({ players, transfers, aedPerPoint, endedAt }) {
  const W = 720, pad = 36;
  const rowH = 46;
  const transfersH = Math.max(transfers.length, 1) * 40;
  const H = 220 + players.length * rowH + 70 + transfersH + 90;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0E0C0A";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1A1712";
  roundRect(ctx, 24, 24, W - 48, H - 48, 28);
  ctx.fill();

  ctx.fillStyle = "#C8923A";
  ctx.font = "700 18px 'DM Sans', sans-serif";
  ctx.fillText("MAHJONGCOMPANION · DUBAI STYLE", 56, 72);
  ctx.fillStyle = "#F0E8DC";
  ctx.font = "800 34px 'DM Sans', sans-serif";
  ctx.fillText("Night settled", 56, 118);
  ctx.fillStyle = "var(--mj-muted)";
  ctx.font = "500 18px 'DM Sans', sans-serif";
  ctx.fillText(formatEndedAt(endedAt) || "Tonight", 56, 148);

  const sorted = [...players].sort((a,b) => (b.score||0) - (a.score||0));
  sorted.forEach((p, i) => {
    const y = 186 + i * rowH;
    ctx.fillStyle = p.color || "#C8923A";
    ctx.beginPath(); ctx.arc(70, y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F0E8DC";
    ctx.font = "700 22px 'DM Sans', sans-serif";
    ctx.fillText(p.name, 92, y + 7);
    const score = Number(p.score) || 0;
    const label = (score > 0 ? "+" : "") + score;
    ctx.fillStyle = score > 0 ? "#8FBC8F" : score < 0 ? "#E05050" : "var(--mj-muted)";
    ctx.textAlign = "right";
    ctx.fillText(label, W - 56, y + 7);
    ctx.textAlign = "left";
  });

  const t0 = 186 + sorted.length * rowH + 24;
  ctx.fillStyle = "#C8923A";
  ctx.font = "700 16px 'DM Sans', sans-serif";
  ctx.fillText("WHO PAYS WHOM", 56, t0);
  if (!transfers.length) {
    ctx.fillStyle = "var(--mj-muted)";
    ctx.font = "500 20px 'DM Sans', sans-serif";
    ctx.fillText("Even — nothing to settle", 56, t0 + 40);
  } else {
    transfers.forEach((t, i) => {
      const y = t0 + 40 + i * 40;
      const money = aedPerPoint > 0 ? `AED ${(t.amount * aedPerPoint).toFixed(0)}` : `${t.amount} pts`;
      ctx.fillStyle = "#E8E0D5";
      ctx.font = "600 20px 'DM Sans', sans-serif";
      ctx.fillText(`${t.fromName}  →  ${t.toName}`, 56, y);
      ctx.textAlign = "right";
      ctx.fillStyle = "#F5C97A";
      ctx.fillText(money, W - 56, y);
      ctx.textAlign = "left";
    });
  }

  const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
  if (!blob) throw new Error("Could not build image");
  const file = new File([blob], "mahjong-settlement.png", { type: "image/png" });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: "Mahjong night", text: "Tonight's settlement" });
    return "shared";
  }
  if (navigator.clipboard?.write && window.ClipboardItem) {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    return "copied";
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "mahjong-settlement.png"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return "downloaded";
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ─── ROOM API HELPERS ─────────────────────────────────────────────────────────
async function apiCreateRoom(gameState) {
  const res = await fetch("/.netlify/functions/room", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ game_state: gameState })
  });
  if (!res.ok) throw new Error((await res.json()).error || "Failed to create room");
  return (await res.json()).room;
}

async function apiFetchRoom(code) {
  const res = await fetch(`/.netlify/functions/room?code=${code.toUpperCase()}`);
  if (res.status===404) throw new Error("Room not found. Check the code and try again.");
  if (!res.ok) throw new Error((await res.json()).error || "Failed to fetch room");
  return (await res.json()).room;
}

async function apiUpdateRoom(code, gameState) {
  const res = await fetch("/.netlify/functions/room", {
    method:"PUT", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ code, game_state: gameState })
  });
  if (!res.ok) throw new Error("Failed to sync room");
}

// ─── LANDING SCREEN ───────────────────────────────────────────────────────────
function LandingScreen({ onContinueLocal, onNewLocal, onCreateRoom, onJoinRoom }) {
  const [joinCode, setJoinCode] = useState("");
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");
  const [showJoin, setShowJoin] = useState(false);
  const [showPast, setShowPast] = useState(false);
  const [archive] = useState(() => loadArchive());
  const regulars = loadRegulars();

  const handleJoin = async () => {
    if (joinCode.length < 4) { setError("Enter a 4-character room code"); return; }
    setJoining(true); setError("");
    try {
      const room = await apiFetchRoom(joinCode.trim());
      onJoinRoom(room);
    } catch(e) {
      setError(e.message);
    } finally { setJoining(false); }
  };

  return (
    <div className="mj-page" style={{minHeight:"100vh",display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",padding:"32px 20px"}}>
      {/* Logo */}
      <div style={{marginBottom:32,textAlign:"center"}}>
        <WindDisc windId="E" size={72}/>
        <div style={{fontSize:28,fontWeight:800,color:"var(--mj-ink)",letterSpacing:"-0.7px",marginTop:16}}>Mahjong</div>
        <div style={{fontSize:14,color:"var(--mj-muted)",marginTop:4,fontWeight:600}}>Dubai table companion</div>
      </div>

      {/* Options */}
      <div style={{width:"100%",maxWidth:380,display:"flex",flexDirection:"column",gap:12}}>

        {/* Continue local game — only if saved state exists */}
        {loadState() && (
          <button onClick={onContinueLocal}
            style={{width:"100%",padding:"18px 20px",background:"linear-gradient(135deg,#C8923A28,#F5C97A12)",
              border:"1.5px solid #C8923A80",borderRadius:14,cursor:"pointer",
              display:"flex",alignItems:"center",gap:14,textAlign:"left"}}>
            <span style={{fontSize:28}}>📱</span>
            <div>
              <div style={{fontSize:16,fontWeight:800,color:"#7A4E0E"}}>Continue game</div>
              <div style={{fontSize:12,color:"var(--mj-muted)",marginTop:2}}>
                Round {loadState().round || 1} · {(loadState().players||[]).map(x=>x.name).filter(n=>n && !/^Player \d+$/.test(n)).join(" · ") || "Saved on this phone"}
              </div>
            </div>
          </button>
        )}

        {/* New local game — always shown */}
        <button onClick={onNewLocal}
          style={{width:"100%",padding:"16px 20px",background:"#FFFFFF",
            border:"0.5px solid var(--mj-line)",borderRadius:14,cursor:"pointer",
            display:"flex",alignItems:"center",gap:14,textAlign:"left"}}>
          <span style={{fontSize:28}}>🎲</span>
          <div>
            <div style={{fontSize:15,fontWeight:700,color:"var(--mj-ink)"}}>Set up a game</div>
              <div style={{fontSize:12,color:"var(--mj-muted)",marginTop:2}}>Four names, then Track the night</div>
          </div>
        </button>

        {regulars.length > 0 && !showPast && (
          <div style={{padding:"10px 14px",background:"#FFFFFF",borderRadius:12,
            border:"0.5px solid var(--mj-line)",fontSize:12,color:"var(--mj-muted)"}}>
            Regulars on this phone: <span style={{color:"var(--mj-ink)",fontWeight:600}}>{regulars.slice(0,4).join(" · ")}</span>
          </div>
        )}

        {/* Create shared room — resets everything */}
        <button onClick={onCreateRoom}
          style={{width:"100%",padding:"16px 20px",background:"linear-gradient(135deg,#C8923A22,#F5C97A11)",
            border:"1.5px solid #C8923A60",borderRadius:14,cursor:"pointer",
            display:"flex",alignItems:"center",gap:14,textAlign:"left"}}>
          <span style={{fontSize:28}}>🔗</span>
          <div>
            <div style={{fontSize:15,fontWeight:700,color:"#7A4E0E"}}>Create shared room</div>
            <div style={{fontSize:12,color:"var(--mj-muted)",marginTop:2}}>Friends watch the scoreboard live</div>
          </div>
        </button>

        {/* Join room */}
        {!showJoin ? (
          <button onClick={()=>setShowJoin(true)}
            style={{width:"100%",padding:"16px 20px",background:"linear-gradient(135deg,#4A7FA522,#88C0D011)",
              border:"1.5px solid #4A7FA560",borderRadius:14,cursor:"pointer",
              display:"flex",alignItems:"center",gap:14,textAlign:"left"}}>
            <span style={{fontSize:28}}>👁️</span>
            <div>
              <div style={{fontSize:15,fontWeight:700,color:"#88C0D0"}}>Join a room</div>
              <div style={{fontSize:12,color:"var(--mj-muted)",marginTop:2}}>Read-only · enter a code</div>
            </div>
          </button>
        ) : (
          <div style={{background:"#FFFFFF",border:"1.5px solid #4A7FA560",borderRadius:14,padding:16}}>
            <div style={{fontSize:13,fontWeight:600,color:"#88C0D0",marginBottom:10}}>Enter Room Code</div>
            <input
              value={joinCode}
              onChange={e=>setJoinCode(e.target.value.toUpperCase().slice(0,4))}
              onKeyDown={e=>e.key==="Enter"&&handleJoin()}
              placeholder="e.g. MJ7X"
              maxLength={4}
              style={{width:"100%",padding:"12px 14px",background:"#F4F0E8",
                border:`1.5px solid ${error?"#E05050":"var(--mj-line)"}`,
                borderRadius:10,color:"var(--mj-ink)",fontSize:22,fontWeight:900,
                letterSpacing:6,textAlign:"center",outline:"none",
                fontFamily:"'DM Sans',sans-serif",marginBottom:8}}
            />
            {error&&<div style={{fontSize:12,color:"#E05050",marginBottom:8}}>{error}</div>}
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>{setShowJoin(false);setJoinCode("");setError("");}}
                style={{flex:1,padding:10,background:"none",border:"0.5px solid var(--mj-line)",
                  borderRadius:8,color:"var(--mj-muted)",fontSize:13,cursor:"pointer"}}>Cancel</button>
              <button onClick={handleJoin} disabled={joining}
                style={{flex:2,padding:10,background:"#4A7FA5",border:"none",
                  borderRadius:8,color:"white",fontSize:14,fontWeight:700,cursor:"pointer",
                  opacity:joining?0.6:1}}>
                {joining?"Joining…":"Join Room →"}
              </button>
            </div>
          </div>
        )}
      </div>

      <button onClick={()=>setShowPast(v=>!v)}
        style={{marginTop:22,background:"none",border:"none",color:"var(--mj-muted)",
          fontSize:13,fontWeight:600,cursor:"pointer"}}>
        {showPast ? "Hide past nights" : archive.length ? `Past nights · ${archive.length}` : "Past nights"}
      </button>

      {showPast && (
        <div style={{width:"100%",maxWidth:380,marginTop:12}}>
          <PastNightsList/>
        </div>
      )}

      <div style={{marginTop:32,fontSize:11,color:"var(--mj-muted)",textAlign:"center"}}>
        Saved on this phone
      </div>
    </div>
  );
}

// ─── GUEST VIEW ───────────────────────────────────────────────────────────────
function GuestView({ room, onLeave }) {
  const [gameState, setGameState] = useState(room.game_state || {});
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [tab, setTab] = useState("track");
  const [handFilter, setHandFilter] = useState("all");
  const [expandedHand, setExpandedHand] = useState(null);

  const game = GAMES[0]; // Dubai by default; could read from gameState.gameId
  const gameAccent = game.accent;

  // Poll every 3 seconds for live updates
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const updated = await apiFetchRoom(room.code);
        setGameState(updated.game_state || {});
        setLastUpdate(new Date());
      } catch {}
    }, 3000);
    return () => clearInterval(interval);
  }, [room.code]);

  const players = gameState.players || [];
  const round = gameState.round || 1;
  const roundWind = gameState.roundWind || "E";
  const roundHistory = gameState.roundHistory || [];
  const sorted = [...players].sort((a,b) => b.score - a.score);
  const dealer = players.find(p => p.windId === "E");
  const dealerStreak = gameState.dealerStreak || 0;
  const bank = gameState.bank || 0;

  // Hands + cats for Dubai
  const allHands = GAME_HANDS[game.id] || [];
  const cats = GAME_CATS[game.id] || [{id:"all",label:"All"}];
  const filteredHands = allHands.filter(h => handFilter==="all" || h.cat===handFilter);

  const tabs = [
    {id:"track", label:"Track", icon:"track"},
    {id:"hands", label:"Hands", icon:"hands"},
    {id:"you",   label:"You",   icon:"you"},
  ];

  return (
    <div className="mj-page" style={{minHeight:"100vh",maxWidth:480,margin:"0 auto"}}>
      <AppTopBar
        roundWind={roundWind}
        round={round}
        dealer={dealer}
        dealerStreak={dealerStreak}
        bank={bank}
        live
        right={(
          <div style={{textAlign:"right"}}>
            <button onClick={onLeave}
              style={{background:"#FFFFFF",border:"0.5px solid var(--mj-line)",borderRadius:8,
                color:"var(--mj-muted)",fontSize:11,padding:"5px 12px",cursor:"pointer"}}>
              Leave
            </button>
            <div style={{fontSize:11,fontWeight:700,color:gameAccent,marginTop:6}}>
              {room.code} · watch
            </div>
          </div>
        )}
      />

      <div style={{padding:"16px 16px 108px"}}>
        {tab==="track" && (
          <div>
            <div style={{background:"rgba(74,127,165,0.12)",border:"0.5px solid rgba(74,127,165,0.3)",
              borderRadius:12,padding:"10px 14px",marginBottom:14,fontSize:13,color:"var(--mj-muted)"}}>
              Watching {room.code}. Only the host can record a win.
              <div style={{fontSize:11,marginTop:4}}>{lastUpdate.toLocaleTimeString()}</div>
            </div>
            {sorted.length === 0 ? (
              <div style={{textAlign:"center",padding:"60px 20px",color:"var(--mj-muted)"}}>
                <div style={{fontSize:15}}>Waiting for the host to start…</div>
              </div>
            ) : [...players].sort((a,b)=>["E","S","W","N"].indexOf(a.windId)-["E","S","W","N"].indexOf(b.windId)).map(p => (
              <TrackPlayerCard
                key={p.id}
                player={p}
                isDealer={p.windId==="E"}
                isRoundWind={p.windId===roundWind}
                dealerStreak={dealerStreak}
                readOnly
              />
            ))}
            <div style={{marginTop:16}}>
              <HandHistoryList history={roundHistory} players={players} accent={gameAccent}/>
            </div>
          </div>
        )}

        {tab==="hands" && (
          <WikiPanel
            game={game}
            allHands={allHands}
            cats={cats}
            filteredHands={filteredHands}
            handFilter={handFilter}
            setHandFilter={setHandFilter}
            expandedHand={expandedHand}
            setExpandedHand={setExpandedHand}
            isDXB
          />
        )}

        {tab==="you" && (
          <div>
            <div className="mj-title" style={{fontSize:24,marginBottom:4}}>You</div>
            <div className="mj-meta" style={{marginBottom:16}}>Watching room {room.code}.</div>
            <div className="mj-card" style={{padding:16}}>
              <div className="mj-section-label">Tonight</div>
              {sorted.map(p=>(
                <div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"5px 0"}}>
                  <span style={{fontSize:14,fontWeight:600}}>{p.name}</span>
                  <span style={{fontSize:14,fontWeight:800,color:p.score>0?"#2F7D4A":p.score<0?"#C23B3B":"var(--mj-muted)"}}>
                    {p.score>0?"+":""}{p.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <BottomNav tabs={tabs} active={tab} onChange={setTab}/>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function MahjongApp() {
  const [appMode, setAppMode] = useState("landing"); // landing | local | host | guest
  const [room, setRoom] = useState(null);
  const [freshStart, setFreshStart] = useState(false); // true = ignore saved state

  const startFreshLocal = () => {
    localStorage.removeItem(STORAGE_KEY);
    setFreshStart(true);
    setAppMode("local");
  };

  const continueLocal = () => {
    setFreshStart(false);
    setAppMode("local");
  };

  const startFreshHost = (r) => {
    localStorage.removeItem(STORAGE_KEY);
    setFreshStart(true);
    setRoom(r);
    setAppMode("host");
  };

  // ── Landing screen ──
  if (appMode === "landing") {
    return (
      <LandingScreen
        onContinueLocal={continueLocal}
        onNewLocal={startFreshLocal}
        onCreateRoom={() => setAppMode("creating")}
        onJoinRoom={(r) => { setRoom(r); setAppMode("guest"); }}
      />
    );
  }

  // ── Creating room ──
  if (appMode === "creating") {
    return <CreatingRoomScreen
      onCreated={(r) => startFreshHost(r)}
      onCancel={() => setAppMode("landing")}
    />;
  }

  // ── Guest view ──
  if (appMode === "guest" && room) {
    return <GuestView room={room} onLeave={() => { setRoom(null); setAppMode("landing"); }}/>;
  }

  // ── Host or local game ──
  return <GameApp
    key={freshStart ? "fresh" : "saved"}  // key change forces full remount = fresh state
    isHost={appMode === "host"}
    room={room}
    freshStart={freshStart}
    onLeaveRoom={() => { setRoom(null); setFreshStart(false); setAppMode("landing"); }}
  />;
}

// ─── CREATING ROOM SCREEN ─────────────────────────────────────────────────────
function CreatingRoomScreen({ onCreated, onCancel }) {
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const create = async () => {
      setCreating(true);
      try {
        const room = await apiCreateRoom({});
        onCreated(room);
      } catch(e) {
        setError(e.message);
        setCreating(false);
      }
    };
    create();
  }, []);

  return (
    <div className="mj-page" style={{minHeight:"100vh",display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",padding:32}}>
      <div style={{fontSize:48,marginBottom:16}}>🔗</div>
      {error ? (
        <>
          <div style={{fontSize:15,fontWeight:600,color:"#E05050",marginBottom:8}}>Failed to create room</div>
          <div style={{fontSize:13,color:"var(--mj-muted)",marginBottom:20,textAlign:"center",maxWidth:300}}>{error}</div>
          <div style={{fontSize:12,color:"var(--mj-muted)",marginBottom:20,textAlign:"center",maxWidth:320,lineHeight:1.6}}>
            Make sure you've set up Supabase (see setup instructions) or use Local Game instead.
          </div>
          <button onClick={onCancel}
            style={{padding:"10px 24px",background:"none",border:"0.5px solid var(--mj-line)",
              borderRadius:10,color:"var(--mj-muted)",fontSize:13,cursor:"pointer"}}>← Back</button>
        </>
      ) : (
        <>
          <div style={{fontSize:16,fontWeight:600,color:"var(--mj-ink)",marginBottom:8}}>Creating room…</div>
          <div style={{fontSize:13,color:"var(--mj-muted)"}}>Connecting to Supabase</div>
        </>
      )}
    </div>
  );
}

// ─── GAME APP (host or local) ─────────────────────────────────────────────────
function GameApp({ isHost = false, room = null, onLeaveRoom, freshStart = false }) {
  const saved = freshStart ? null : loadState();

  const [activeGame, setActiveGame] = useState(GAMES[0]);
  const [tab, setTab] = useState("track");
  const [players, setPlayers] = useState(saved?.players || playersFromRegulars());
  const [round, setRound] = useState(saved?.round || 1);
  const [roundWind, setRoundWind] = useState(saved?.roundWind || "E");
  const [roundHistory, setRoundHistory] = useState(saved?.roundHistory || []);
  const [dealerStreak, setDealerStreak] = useState(saved?.dealerStreak || 0);
  const [bank, setBank] = useState(saved?.bank || 0);
  const [scoreInputs, setScoreInputs] = useState({});
  const [handFilter, setHandFilter] = useState("all");
  const [expandedHand, setExpandedHand] = useState(null);
  const [pendingScore, setPendingScore] = useState(null);
  const [heldDiscard, setHeldDiscard] = useState(null);
  const [pendingPayment, setPendingPayment] = useState(null);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [showSetup, setShowSetup] = useState(freshStart || !saved);
  const [showScoreSheet, setShowScoreSheet] = useState(false);
  const [showAdjust, setShowAdjust] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const [tableAction, setTableAction] = useState(null);
  const [actionDraft, setActionDraft] = useState({});
  const [aedPerPoint, setAedPerPoint] = useState(() => loadAed());
  const [settleNote, setSettleNote] = useState("");
  const [regulars, setRegulars] = useState(() => loadRegulars());
  const sheetScrollRef = useRef(null);

  useEffect(() => {
    if (sheetScrollRef.current) sheetScrollRef.current.scrollTop = 0;
  }, [tableAction, showScoreSheet]);

  // Persist locally
  useEffect(() => {
    saveState({ gameId:activeGame.id, players, round, roundWind, roundHistory, dealerStreak, bank });
  }, [activeGame.id, players, round, roundWind, roundHistory, dealerStreak, bank]);

  useEffect(() => { saveAed(aedPerPoint); }, [aedPerPoint]);

  // Sync to room if host
  useEffect(() => {
    if (!isHost || !room) return;
    const gameState = { players, round, roundWind, roundHistory, gameId:activeGame.id, dealerStreak, bank };
    apiUpdateRoom(room.code, gameState).catch(()=>{});
  }, [players, round, roundWind, roundHistory, dealerStreak, bank, isHost, room]);

  const game = activeGame;
  const isDXB = game.id === "dubai";
  const allHands = GAME_HANDS[game.id] || [];
  const cats = GAME_CATS[game.id] || [{id:"all",label:"All"}];

  const filteredHands = allHands.filter(h => {
    if(handFilter==="all") return true;
    if(isDXB) return h.cat===handFilter;
    if(handFilter==="limit") return String(h.faan||h.tai||"").toLowerCase().includes("limit")||String(h.faan||h.tai||"")>="40";
    if(handFilter==="high") { const v=parseInt(h.faan||h.tai); return !isNaN(v)&&v>=5; }
    return true;
  });

  const addRound = () => {
    const entries = players.map(p=>({pid:p.id,name:p.name,delta:Number(scoreInputs[p.id]||0)}));
    const windsBefore = Object.fromEntries(players.map(p=>[p.id,p.windId]));
    const newHistory = [...roundHistory, {id:Date.now(), type:"adjust", round, entries, windsBefore, roundWindBefore: roundWind, dealerStreakBefore: dealerStreak}];
    const newPlayers = players.map(x=>({...x,score:x.score+Number(scoreInputs[x.id]||0)}));
    setRoundHistory(newHistory);
    setPlayers(newPlayers);
    setScoreInputs({});
    setRound(r=>r+1);
  };

  const resetScores = () => {
    if (!window.confirm("Reset all scores and history? Names and seats stay.")) return;
    const reset = players.map(x=>({...x,score:0}));
    setPlayers(reset);
    setRoundHistory([]);
    setRound(1);
    setDealerStreak(0);
    setBank(0);
    setScoreInputs({});
  };

  const setPlayerCount = (n) => {
    const target = n === 3 ? 3 : 4;
    setPlayers(prev => {
      if (prev.length === target) return prev;
      const names = loadRegulars();
      let next;
      if (target < prev.length) {
        next = prev.slice(0, target);
      } else {
        next = [...prev];
        for (let i = prev.length; i < target; i++) {
          const d = DEFAULT_PLAYERS[i];
          next.push({ ...d, name: names[i] || d.name, score: 0 });
        }
      }
      return next.map((p, i) => ({ ...p, windId: WINDS[i].id }));
    });
    setRoundWind(rw => (WINDS.slice(0, target).some(w => w.id === rw) ? rw : "E"));
  };

  const fullReset = () => {
    if (!window.confirm("Start a new game? This clears names, seats, and scores.")) return;
    setPlayers(playersFromRegulars(players.length));
    setRoundHistory([]);
    setRound(1);
    setRoundWind("E");
    setDealerStreak(0);
    setBank(0);
    setScoreInputs({});
    setShowSetup(true);
    setRegulars(loadRegulars());
    localStorage.removeItem(STORAGE_KEY);
  };

  const sorted = [...players].sort((a,b)=>b.score-a.score);
  const windLabel = w => WINDS.find(x=>x.id===w);

  // Build prefill hints from player seats for wizard
  const getWizardHints = (winnerId) => {
    const winner = players.find(p=>p.id===winnerId);
    if (!winner) return {};
    return {
      _winnerSeat: winner.windId,
      _roundWind: roundWind,
    };
  };

  const tabs=[
    {id:"track",label:"Track",icon:"track"},
    {id:"score",label:"Score",icon:"score"},
    {id:"hands",label:"Hands",icon:"hands"},
    {id:"you",label:"You",icon:"you"},
  ];

  // Dubai / Taiwanese payment (taiwanese-mahjong.com/rules):
  // - Self-pick: each loser pays the full hand score; the dealer (East) pays 1 extra.
  // - Discard: only the discarder pays. Up to 3 players can win the same discard.
  // - Hand score separately includes +1 when East wins or East discards the Mahjong tile.

  const calcPayments = (score, winnerId, winType, discarderId, opts = {}) => {
    const winnerIds = (opts.winnerIds?.length ? opts.winnerIds : (winnerId ? [winnerId] : []))
      .map(Number)
      .filter(id => players.some(p => p.id === id));
    const scores = opts.scoresByWinner || {};
    if (!winnerIds.length) return [];
    const payments = [];

    if (winType === "self_pick") {
      const wid = winnerIds[0];
      const amt = Number(scores[wid] ?? score);
      players.filter(p => p.id !== wid).forEach(loser => {
        // Dealer pays hand score + 1 when losing to a self-pick
        const pay = loser.windId === "E" ? amt + DXB_SCORE.east_dealer : amt;
        payments.push({ fromId: loser.id, toId: wid, amount: pay });
      });
    } else {
      if (!players.some(p => p.id === discarderId)) return [];
      winnerIds.forEach(wid => {
        if (wid === discarderId) return;
        payments.push({ fromId: discarderId, toId: wid, amount: Number(scores[wid] ?? score) });
      });
    }

    return payments;
  };

  // ── DEALER ROTATION ───────────────────────────────────────────────────────────
  // After each round:
  // - If East (dealer) WON → East keeps the deal (no rotation)
  // - If East did NOT win → deal passes to next seat (3p: E→S→W→E · 4p: E→S→W→N→E)
  // Round wind advances after one full deal rotation through all seats.
  const WIND_ORDER = WINDS.slice(0, players.length).map(w => w.id);
  const SEAT_COUNT = WIND_ORDER.length;

  const rotateDealerIfNeeded = (winnerId, newPlayers) => {
    const winnerIds = Array.isArray(winnerId) ? winnerId : (winnerId ? [winnerId] : []);
    const eastWon = winnerIds.some(id => newPlayers.find(p => p.id === id)?.windId === "E");
    if (eastWon) return { rotatedPlayers: newPlayers, newRoundWind: roundWind };

    const rotated = newPlayers.map(p => {
      const idx = WIND_ORDER.indexOf(p.windId);
      const nextWind = WIND_ORDER[(idx - 1 + SEAT_COUNT) % SEAT_COUNT];
      return { ...p, windId: nextWind };
    });

    const windIdx = WIND_ORDER.indexOf(roundWind);
    const newRoundWind = round % SEAT_COUNT === 0
      ? WIND_ORDER[(windIdx + 1) % SEAT_COUNT]
      : roundWind;

    return { rotatedPlayers: rotated, newRoundWind };
  };

  const applyPayments = (payments, winnerId, winType, opts = {}) => {
    const winnerIds = (opts.winnerIds?.length ? opts.winnerIds : (winnerId ? [winnerId] : [])).map(Number);
    const deltas = {};
    payments.forEach(({ fromId, toId, amount }) => {
      deltas[fromId] = (deltas[fromId] || 0) - amount;
      deltas[toId]   = (deltas[toId]   || 0) + amount;
    });

    const takeBank = winType === "self_pick" && bank > 0 && !opts.holdRound;
    const bankTaken = takeBank ? bank : 0;
    if (takeBank) deltas[winnerIds[0]] = (deltas[winnerIds[0]] || 0) + bankTaken;

    const updatedPlayers = players.map(p => ({
      ...p, score: p.score + (deltas[p.id] || 0)
    }));

    const entries = players.map(p => ({
      pid: p.id, name: p.name, delta: deltas[p.id] || 0
    }));

    const windsBefore = Object.fromEntries(players.map(p => [p.id, p.windId]));
    const eastWon = winnerIds.some(id => players.find(p => p.id === id)?.windId === "E");

    if (opts.holdRound && winType === "discard") {
      setRoundHistory(h => [...h, {
        id: Date.now(), type: "win", round, entries, payments,
        winnerId: winnerIds[0], winnerIds, holdRound: true,
        windsBefore, roundWindBefore: roundWind, dealerStreakBefore: dealerStreak,
        bankBefore: bank, bankAfter: bank, bankTaken: 0,
      }]);
      setPlayers(updatedPlayers);
      setHeldDiscard({
        discarderId: opts.discarderId,
        winnerIds: [...(heldDiscard?.winnerIds || []), ...winnerIds].filter((id, i, a) => a.indexOf(id) === i),
      });
      setPendingPayment(null);
      setPendingScore(null);
      setTab("score");
      return;
    }

    const rotateIds = [...(heldDiscard?.winnerIds || []), ...winnerIds].filter((id, i, a) => a.indexOf(id) === i);
    const { rotatedPlayers, newRoundWind } = rotateDealerIfNeeded(rotateIds, updatedPlayers);
    const nextStreak = rotateIds.some(id => players.find(p => p.id === id)?.windId === "E") ? dealerStreak + 1 : 0;
    setRoundHistory(h => [...h, {
      id: Date.now(), type: "win", round, entries, payments,
      winnerId: winnerIds[0], winnerIds: rotateIds,
      windsBefore, roundWindBefore: roundWind, dealerStreakBefore: dealerStreak,
      bankBefore: bank, bankAfter: takeBank ? 0 : bank, bankTaken,
    }]);
    setPlayers(rotatedPlayers);
    setRoundWind(newRoundWind);
    setDealerStreak(nextStreak);
    if (takeBank) setBank(0);
    setRound(r => r + 1);
    setHeldDiscard(null);
    setPendingPayment(null);
    setPendingScore(null);
  };

  const pushLedger = ({ type, deltas, bumpRound, keepEast, extra = {} }) => {
    const entries = players.map(p => ({ pid: p.id, name: p.name, delta: Number(deltas[p.id] || 0) }));
    const windsBefore = Object.fromEntries(players.map(p => [p.id, p.windId]));
    const nextBank = extra.bankAfter !== undefined ? extra.bankAfter : bank;
    const scored = players.map(p => ({ ...p, score: p.score + (deltas[p.id] || 0) }));
    setRoundHistory(h => [...h, {
      id: Date.now(), type, round, entries, windsBefore,
      roundWindBefore: roundWind, dealerStreakBefore: dealerStreak,
      bankBefore: bank, ...extra,
    }]);
    if (extra.bankAfter !== undefined) setBank(nextBank);
    if (bumpRound && !keepEast) {
      const { rotatedPlayers, newRoundWind } = rotateDealerIfNeeded(null, scored);
      setPlayers(rotatedPlayers);
      setRoundWind(newRoundWind);
      setDealerStreak(0);
    } else {
      setPlayers(scored);
      if (keepEast) setDealerStreak(s => s + 1);
    }
    if (bumpRound) setRound(r => r + 1);
    setTableAction(null);
    setActionDraft({});
  };

  const applyException = (ledger) => {
    if (!ledger?.ready) return;
    pushLedger({
      type: ledger.type,
      deltas: ledger.deltas,
      bumpRound: ledger.bumpRound,
      keepEast: ledger.keepEast,
      extra: { ...ledger.extra, payments: ledger.payments },
    });
    setShowScoreSheet(false);
    setTab("track");
  };

  const endNightAndReset = (goHome) => {
    const msg = goHome
      ? "Save this night to Past nights and go home?"
      : "Save this night and start a new scorecard with the same names?";
    if (!window.confirm(msg)) return;
    archiveNight({ players, round, roundHistory, roundWind, dealerStreak, bank });
    rememberPlayers(players);
    setRegulars(loadRegulars());
    const kept = players.map((p, i) => ({
      ...DEFAULT_PLAYERS[i],
      name: isPlaceholderName(p.name) ? (DEFAULT_PLAYERS[i]?.name || p.name) : p.name,
      color: p.color,
    }));
    setPlayers(kept);
    setRoundHistory([]);
    setRound(1);
    setRoundWind("E");
    setDealerStreak(0);
    setBank(0);
    setScoreInputs({});
    setPendingPayment(null);
    setPendingScore(null);
    setHeldDiscard(null);
    setTableAction(null);
    setActionDraft({});
    setShowSetup(true);
    saveState({ gameId: activeGame.id, players: kept, round: 1, roundWind: "E", roundHistory: [], dealerStreak: 0, bank: 0 });
    if (goHome) {
      localStorage.removeItem(STORAGE_KEY);
      if (onLeaveRoom) onLeaveRoom();
    }
  };

  const undoLastHand = () => {
    if (!roundHistory.length) return;
    if (!window.confirm("Undo the last hand?")) return;
    const last = roundHistory[roundHistory.length - 1];
    setPlayers(players.map(p => {
      const e = (last.entries || []).find(x => x.pid === p.id);
      const wind = last.windsBefore?.[p.id] ?? p.windId;
      return { ...p, score: p.score - (e?.delta || 0), windId: wind };
    }));
    if (last.roundWindBefore) setRoundWind(last.roundWindBefore);
    if (last.dealerStreakBefore !== undefined) setDealerStreak(last.dealerStreakBefore);
    if (last.bankBefore !== undefined) setBank(last.bankBefore);
    const midHand = last.type === "gong" || last.type === "chase" || last.type === "flower";
    if (!midHand) setRound(last.round || Math.max(1, round - 1));
    setRoundHistory(h => h.slice(0, -1));
    setPendingPayment(null);
    setPendingScore(null);
    setHeldDiscard(null);
    setTableAction(null);
  };

  const handleWizardScore = (score, meta = {}) => {
    setShowScoreSheet(false);
    setTableAction(null);
    setActionDraft({});
    const winnerIds = (meta.winnerIds?.length ? meta.winnerIds : (meta.winnerId ? [meta.winnerId] : []))
      .map(Number);
    const discarderId = meta.discarderId ?? heldDiscard?.discarderId ?? null;
    const winType = meta.winType ?? (heldDiscard ? "discard" : null);
    const scoresByWinner = meta.scoresByWinner || (winnerIds.length === 1 ? { [winnerIds[0]]: score } : {});
    const pending = {
      pts: score,
      _winnerId: winnerIds[0] ?? null,
      _winnerIds: winnerIds,
      _winType: winType,
      _discarderId: discarderId,
      _scoresByWinner: scoresByWinner,
    };
    setPendingScore(pending);
    const canPay = winnerIds.length && winType
      && (winType !== "discard" || discarderId);
    if (canPay) {
      setPendingPayment({
        score,
        payments: calcPayments(score, winnerIds[0], winType, discarderId, { winnerIds, scoresByWinner }),
        winnerId: winnerIds[0],
        winnerIds,
        scoresByWinner,
        winType,
        discarderId,
      });
    } else {
      setPendingPayment(null);
    }
    setTab("track");
  };

  return (
    <div className="mj-page" style={{minHeight:"100vh",maxWidth:480,margin:"0 auto"}}>

      <AppTopBar
        roundWind={roundWind}
        round={round}
        dealer={players.find(p => p.windId === "E")}
        dealerStreak={dealerStreak}
        bank={bank}
        right={(
          <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6}}>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              {isHost && room && (
                <button
                  onClick={()=>{
                    const share = () => {
                      navigator.clipboard?.writeText(room.code);
                      setShareNote("Code copied");
                      setTimeout(()=>setShareNote(""), 1800);
                    };
                    if (navigator.share) {
                      navigator.share({ title:"Join my Mahjong game", text:`Join my game with code: ${room.code}` }).catch(share);
                    } else share();
                  }}
                  style={{background:`${game.color}20`,border:`1px solid ${game.color}50`,
                    borderRadius:10,padding:"5px 10px",color:game.accent,
                    fontSize:13,fontWeight:900,cursor:"pointer",letterSpacing:2}}>
                  {room.code}
                </button>
              )}
              {onLeaveRoom && (
                <button onClick={onLeaveRoom}
                  style={{background:"none",border:"0.5px solid var(--mj-line)",borderRadius:8,
                    color:"var(--mj-muted)",fontSize:11,padding:"5px 10px",cursor:"pointer"}}>
                  Home
                </button>
              )}
            </div>
            <div style={{fontSize:11,fontWeight:700,color:game.accent}}>Dubai</div>
          </div>
        )}
      />
      {shareNote && <div style={{padding:"8px 18px 0",fontSize:12,color:game.accent}}>{shareNote}</div>}

      <div style={{padding:"16px 16px 108px"}}>

        {/* ── TRACK ── */}
        {tab==="track"&&(
          <div>

            {/* ── GAME SETUP PANEL ── */}
            {showSetup && (
              <div style={{background:"#FFFFFF",borderRadius:16,border:`1.5px solid ${game.color}60`,padding:18,marginBottom:18}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <div style={{fontSize:16,fontWeight:700,color:"var(--mj-ink)"}}>🎲 Player Setup</div>
                  <button onClick={()=>setShowSetup(false)} style={{background:"none",border:"none",color:"var(--mj-muted)",fontSize:20,cursor:"pointer",lineHeight:1,padding:"0 4px"}}>✕</button>
                </div>
                <div style={{fontSize:12,color:"var(--mj-muted)",marginBottom:16}}>Enter names and assign wind seats</div>

                <div style={{marginBottom:16}}>
                  <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.5,textTransform:"uppercase",marginBottom:8}}>Players</div>
                  <div style={{display:"flex",gap:8}}>
                    {[3,4].map(n=>(
                      <button key={n} type="button" onClick={()=>setPlayerCount(n)}
                        style={{flex:1,padding:"10px 4px",borderRadius:10,
                          border:`1.5px solid ${players.length===n?game.color:"var(--mj-line)"}`,
                          background:players.length===n?`${game.color}25`:"transparent",cursor:"pointer",
                          color:players.length===n?game.accent:"var(--mj-muted)",fontSize:14,fontWeight:700}}>
                        {n} players
                      </button>
                    ))}
                  </div>
                </div>

                {regulars.length > 0 && (
                  <div style={{marginBottom:14}}>
                    <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:8}}>Saved regulars</div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                      {regulars.map(name => {
                        const used = players.some(p => p.name === name);
                        return (
                          <button key={name} type="button"
                            onClick={() => {
                              if (used) {
                                setPlayers(pl => pl.map(x => x.name === name ? { ...x, name: `Player ${x.id}` } : x));
                                return;
                              }
                              setPlayers(pl => {
                                const empty = pl.find(x => isPlaceholderName(x.name));
                                if (!empty) return pl;
                                return pl.map(x => x.id === empty.id ? { ...x, name } : x);
                              });
                            }}
                            style={{padding:"5px 10px",borderRadius:16,cursor:"pointer",
                              border:`1px solid ${used?"#C8923A80":"var(--mj-line)"}`,
                              background:used?"rgba(200,146,58,0.2)":"transparent",
                              color:used?"#F5C97A":"var(--mj-muted)",fontSize:12,fontWeight:600}}>
                            {used ? `✓ ${name}` : name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {players.map(p => {
                  const wInfo = windLabel(p.windId);
                  return (
                    <div key={p.id} style={{marginBottom:14,padding:12,background:"#F4F0E8",borderRadius:12,border:`1px solid ${p.color}30`}}>
                      {/* Name input — always editable */}
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                        <div style={{width:12,height:12,borderRadius:"50%",background:p.color,flexShrink:0}}/>
                        <input
                          value={p.name}
                          onChange={e=>setPlayers(pl=>pl.map(x=>x.id===p.id?{...x,name:e.target.value}:x))}
                          placeholder={`Player ${p.id} name`}
                          style={{flex:1,background:"transparent",border:"none",borderBottom:`1.5px solid ${p.color}60`,
                            color:"var(--mj-ink)",fontSize:16,fontWeight:700,outline:"none",padding:"4px 2px",
                            fontFamily:"inherit"}}
                        />
                      </div>
                      {/* Wind seat picker */}
                      <div style={{display:"flex",gap:5}}>
                        {WINDS.slice(0, players.length).map(w=>(
                          <button key={w.id} onClick={()=>setPlayers(pl=>pl.map(x=>x.id===p.id?{...x,windId:w.id}:x))}
                            style={{flex:1,padding:"7px 2px",borderRadius:8,
                              border:`1.5px solid ${p.windId===w.id?p.color:"var(--mj-line)"}`,
                              background:p.windId===w.id?`${p.color}30`:"transparent",
                              cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                            <span style={{fontSize:16}}>{w.emoji}</span>
                            <span style={{fontSize:9,fontWeight:700,
                              color:p.windId===w.id?p.color:"var(--mj-muted)",
                              letterSpacing:0.5}}>{w.label.toUpperCase()}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {/* Round wind */}
                <div style={{paddingTop:12,borderTop:"0.5px solid var(--mj-line)"}}>
                  <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.5,textTransform:"uppercase",marginBottom:8}}>Prevailing (Round) Wind</div>
                  <div style={{display:"flex",gap:6}}>
                    {WINDS.slice(0, players.length).map(w=>(
                      <button key={w.id} onClick={()=>setRoundWind(w.id)}
                        style={{flex:1,padding:"8px 4px",borderRadius:8,
                          border:`1.5px solid ${roundWind===w.id?game.color:"var(--mj-line)"}`,
                          background:roundWind===w.id?`${game.color}25`:"transparent",cursor:"pointer",
                          display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                        <span style={{fontSize:16}}>{w.emoji}</span>
                        <span style={{fontSize:10,fontWeight:700,color:roundWind===w.id?game.color:"var(--mj-muted)"}}>{w.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={()=>{ rememberPlayers(players); setRegulars(loadRegulars()); setShowSetup(false); }}
                  style={{marginTop:14,width:"100%",padding:13,background:game.color,border:"none",
                    borderRadius:10,color:"#0E0C0A",fontSize:15,fontWeight:700,cursor:"pointer"}}>
                  Start Game ✓
                </button>
              </div>
            )}

            {/* ── PAYMENT FLOW — shown after wizard calculates score ── */}
            {pendingScore !== null && pendingPayment === null && typeof pendingScore === "object" && (
              <div style={{background:"#FFFFFF",borderRadius:14,border:`1.5px solid ${game.color}50`,padding:16,marginBottom:16}}>
                <div style={{fontSize:13,fontWeight:700,color:game.accent,marginBottom:4}}>
                  🀄 Score: <span style={{fontSize:22,fontWeight:900}}>{pendingScore?.pts ?? pendingScore}</span> pts
                </div>
                <div style={{fontSize:12,color:"var(--mj-muted)",marginBottom:14}}>Select winner and how they won to calculate payments</div>

                {/* Winner picker */}
                <div style={{marginBottom:12}}>
                  <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:7}}>Who won?</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {players.map(p => {
                      const WEMOJI = {E:"🀀",S:"🀁",W:"🀂",N:"🀃"};
                      const sel = pendingScore?._winnerId === p.id;
                      return (
                        <button key={p.id}
                          onClick={()=>setPendingScore(s=>({...s,_winnerId:p.id,_discarderId:null,_winType:null}))}
                          style={{padding:"7px 13px",borderRadius:20,
                            border:`1.5px solid ${pendingScore._winnerId===p.id?p.color:"var(--mj-line)"}`,
                            background:pendingScore._winnerId===p.id?`${p.color}25`:"transparent",
                            cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
                          <span style={{fontSize:14}}>{WEMOJI[p.windId]||"🀀"}</span>
                          <span style={{fontSize:13,fontWeight:700,color:pendingScore._winnerId===p.id?p.color:"var(--mj-muted)"}}>{p.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Win type */}
                {pendingScore._winnerId && (
                  <div style={{marginBottom:12}}>
                    <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:7}}>How did they win?</div>
                    <div style={{display:"flex",gap:8}}>
                      {[
                        {id:"self_pick", label:"Self Pick",    emoji:"🤲", sub:"All 3 pay full score. East pays +1 extra."},
                        {id:"discard",   label:"Discard Win",  emoji:"♟️", sub:"Only discarder pays."},
                      ].map(wt=>(
                        <button key={wt.id}
                          onClick={()=>setPendingScore(s=>({...s,_winType:wt.id,_discarderId:null}))}
                          style={{flex:1,padding:"10px 8px",borderRadius:12,
                            border:`1.5px solid ${pendingScore._winType===wt.id?game.color:"var(--mj-line)"}`,
                            background:pendingScore._winType===wt.id?`${game.color}20`:"transparent",
                            cursor:"pointer",textAlign:"center"}}>
                          <div style={{fontSize:20,marginBottom:3}}>{wt.emoji}</div>
                          <div style={{fontSize:13,fontWeight:700,color:pendingScore._winType===wt.id?game.accent:"var(--mj-muted)"}}>{wt.label}</div>
                          <div style={{fontSize:10,color:"var(--mj-muted)",marginTop:1}}>{wt.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Discarder picker */}
                {pendingScore._winType==="discard" && (
                  <div style={{marginBottom:12}}>
                    <div style={{fontSize:11,color:"var(--mj-muted)",letterSpacing:1.2,textTransform:"uppercase",marginBottom:4}}>Who discarded the winning tile?</div>
                    <div style={{fontSize:11,color:"var(--mj-muted)",marginBottom:8,lineHeight:1.5}}>
                      Only this player pays the hand points.
                    </div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                      {players.filter(p=>p.id!==pendingScore._winnerId).map(p=>{
                        const WEMOJI = {E:"🀀",S:"🀁",W:"🀂",N:"🀃"};
                        const isSelected = pendingScore._discarderId===p.id;
                        return (
                          <button key={p.id}
                            onClick={()=>setPendingScore(s=>({...s,_discarderId:p.id}))}
                            style={{padding:"7px 12px",borderRadius:20,
                              border:`1.5px solid ${isSelected?p.color:"var(--mj-line)"}`,
                              background:isSelected?`${p.color}25`:"transparent",
                              cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
                            <span style={{fontSize:13}}>{WEMOJI[p.windId]||"🀀"}</span>
                            <span style={{fontSize:12,fontWeight:600,color:isSelected?p.color:"var(--mj-muted)"}}>{p.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Calculate button */}
                {pendingScore._winType &&
                  (pendingScore._winType==="self_pick" || pendingScore._discarderId) && (
                  <button
                    onClick={()=>{
                      const pts = Number(pendingScore?.pts ?? pendingScore);
                      const winnerIds = pendingScore._winnerIds?.length ? pendingScore._winnerIds : [pendingScore._winnerId];
                      const scoresByWinner = pendingScore._scoresByWinner || {};
                      const payments = calcPayments(
                        pts,
                        pendingScore._winnerId,
                        pendingScore._winType,
                        pendingScore._discarderId,
                        { winnerIds, scoresByWinner }
                      );
                      setPendingPayment({
                        score: pts, payments,
                        winnerId: pendingScore._winnerId,
                        winnerIds,
                        scoresByWinner,
                        winType: pendingScore._winType,
                        discarderId: pendingScore._discarderId,
                      });
                    }}
                    style={{width:"100%",padding:12,background:game.color,border:"none",borderRadius:10,color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:"pointer"}}>
                    Calculate payments →
                  </button>
                )}

                <button onClick={()=>setPendingScore(null)}
                  style={{marginTop:8,width:"100%",padding:8,background:"none",border:"0.5px solid var(--mj-line)",borderRadius:10,color:"var(--mj-muted)",fontSize:12,cursor:"pointer"}}>
                  Cancel
                </button>
              </div>
            )}

            {/* ── PAYMENT CONFIRMATION ── */}
            {pendingPayment && (
              <div style={{background:"#FFFFFF",borderRadius:14,border:`1.5px solid ${game.color}60`,padding:16,marginBottom:16}}>
                <div style={{fontSize:13,fontWeight:700,color:game.accent,marginBottom:12}}>💰 Payment breakdown</div>
                {pendingPayment.payments.map((pay,i)=>{
                  const from = players.find(p=>p.id===pay.fromId);
                  const to   = players.find(p=>p.id===pay.toId);
                  if(!from||!to) return null;
                  const WEMOJI = {E:"🀀",S:"🀁",W:"🀂",N:"🀃"};
                  const reason = (pendingPayment.winnerIds || []).length > 1
                    ? `To ${to.name}`
                    : "";
                  return (
                    <div key={i} style={{display:"flex",alignItems:"center",gap:10,
                      padding:"9px 0",borderBottom:"0.5px solid var(--mj-line)"}}>
                      <div style={{flex:1}}>
                        <span style={{fontSize:13,color:"#E05050",fontWeight:600}}>
                          {WEMOJI[from.windId]} {from.name}
                        </span>
                        <span style={{fontSize:13,color:"var(--mj-muted)"}}> → </span>
                        <span style={{fontSize:13,color:"#8FBC8F",fontWeight:600}}>
                          {WEMOJI[to.windId]} {to.name}
                        </span>
                        {reason&&<div style={{fontSize:10,color:"var(--mj-muted)",marginTop:1}}>{reason}</div>}
                      </div>
                      <div style={{fontSize:18,fontWeight:900,color:game.accent,flexShrink:0}}>
                        {pay.amount} pts
                      </div>
                    </div>
                  );
                })}
                {/* Net summary */}
                <div style={{marginTop:10,padding:"8px 0"}}>
                  {(() => {
                    const deltas = {};
                    pendingPayment.payments.forEach(({fromId,toId,amount})=>{
                      deltas[fromId]=(deltas[fromId]||0)-amount;
                      deltas[toId]  =(deltas[toId]  ||0)+amount;
                    });
                    return players.map(p=>{
                      const d=deltas[p.id]||0;
                      if(d===0) return null;
                      return (
                        <div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"3px 0"}}>
                          <span style={{fontSize:12,color:"var(--mj-muted)"}}>{p.name}</span>
                          <span style={{fontSize:13,fontWeight:700,color:d>0?"#8FBC8F":"#E05050"}}>{d>0?"+":""}{d}</span>
                        </div>
                      );
                    });
                  })()}
                </div>
                {pendingPayment.winType === "self_pick" && bank > 0 && (
                  <div style={{marginTop:8,padding:"10px 12px",borderRadius:12,background:"#FFF6E5",
                    border:"1px solid rgba(183,121,31,0.3)",fontSize:13,color:"#8A5A12",fontWeight:700}}>
                    Self pick takes the Bank · +{bank} pts · Bank resets to 0
                  </div>
                )}
                {pendingPayment.winType === "discard" && bank > 0 && (
                  <div style={{marginTop:8,padding:"10px 12px",borderRadius:12,background:"#F4F1EA",
                    border:"1px solid rgba(28,25,23,0.08)",fontSize:13,color:"#6B6560"}}>
                    Discard win — Bank stays at {bank}
                  </div>
                )}
                {/* Dealer rotation notice */}
                {(() => {
                  const ids = [...(heldDiscard?.winnerIds || []), ...(pendingPayment.winnerIds || [pendingPayment.winnerId])];
                  const eastWon = ids.some(id => players.find(p=>p.id===id)?.windId === "E");
                  const multi = (pendingPayment.winnerIds || []).length > 1;
                  return (
                    <div style={{marginTop:10,padding:"8px 12px",borderRadius:8,
                      background:eastWon?"rgba(245,201,122,0.1)":"rgba(100,180,100,0.1)",
                      border:`0.5px solid ${eastWon?"rgba(245,201,122,0.3)":"rgba(100,180,100,0.3)"}`,
                      fontSize:12,color:eastWon?"#F5C97A":"#8FBC8F"}}>
                      {eastWon
                        ? "🎴 East is among the winners — dealer keeps the deal"
                        : "🔄 Dealer passes to next seat after this tile is fully paid"}
                      {multi ? " · Discarder pays each winner." : ""}
                    </div>
                  );
                })()}
                <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:12}}>
                  {pendingPayment.winType === "discard" && (pendingPayment.winnerIds || [pendingPayment.winnerId]).length < 3 && (
                    <button onClick={()=>applyPayments(
                      pendingPayment.payments,
                      pendingPayment.winnerId,
                      pendingPayment.winType,
                      { holdRound: true, winnerIds: pendingPayment.winnerIds || [pendingPayment.winnerId], discarderId: pendingPayment.discarderId || pendingScore?._discarderId }
                    )}
                      style={{width:"100%",padding:11,background:"#FFFFFF",border:`1.5px solid ${game.color}`,
                        borderRadius:10,color:game.accent,fontSize:13,fontWeight:700,cursor:"pointer"}}>
                      Pay this winner — someone else also won
                    </button>
                  )}
                  <div style={{display:"flex",gap:10}}>
                    <button onClick={()=>{setPendingPayment(null);setPendingScore(null);}}
                      style={{flex:1,padding:10,background:"none",border:"0.5px solid var(--mj-line)",borderRadius:10,color:"var(--mj-muted)",fontSize:12,cursor:"pointer"}}>Cancel</button>
                    <button onClick={()=>applyPayments(
                      pendingPayment.payments,
                      pendingPayment.winnerId,
                      pendingPayment.winType,
                      { winnerIds: pendingPayment.winnerIds || [pendingPayment.winnerId], discarderId: pendingPayment.discarderId }
                    )}
                      style={{flex:2,padding:11,background:game.color,border:"none",borderRadius:10,color:"#0E0C0A",fontSize:14,fontWeight:700,cursor:"pointer"}}>
                      Confirm & update scores ✓
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── SCOREBOARD ── */}
            <div style={{marginBottom:16}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div>
                  <div className="mj-section-label" style={{marginBottom:4}}>The table</div>
                  {bank > 0 && (
                    <div style={{fontSize:12,fontWeight:700,color:"#8A5A12"}}>Bank {bank} · next self pick</div>
                  )}
                </div>
                <button onClick={()=>setShowSetup(v=>!v)}
                  style={{background:"#FFFFFF",border:"0.5px solid var(--mj-line)",borderRadius:10,
                    color:"var(--mj-ink)",fontSize:12,fontWeight:650,padding:"6px 12px",cursor:"pointer"}}>
                  Setup
                </button>
              </div>
              {[...players].sort((a,b)=>["E","S","W","N"].indexOf(a.windId)-["E","S","W","N"].indexOf(b.windId)).map((p)=>{
                const isDealer = p.windId==="E";
                const isRoundWind = p.windId===roundWind;
                return (
                  <TrackPlayerCard
                    key={p.id}
                    player={p}
                    isDealer={isDealer}
                    isRoundWind={isRoundWind}
                    dealerStreak={dealerStreak}
                    editing={editingPlayer===p.id}
                    onEdit={()=>setEditingPlayer(p.id)}
                    onNameChange={(name)=>setPlayers(pl=>pl.map(x=>x.id===p.id?{...x,name}:x))}
                    onNameBlur={()=>setEditingPlayer(null)}
                  />
                );
              })}
            </div>

            {heldDiscard && pendingScore === null && pendingPayment === null && (
              <div style={{marginBottom:14,padding:"12px 14px",borderRadius:14,background:"#FFF6E5",
                border:"1px solid rgba(183,121,31,0.3)"}}>
                <div style={{fontSize:14,fontWeight:800,color:"#8A5A12",marginBottom:4}}>Same discard still open</div>
                <div style={{fontSize:13,color:"#8A5A12",lineHeight:1.45}}>
                  Score the next player who won on that tile. East does not pass until you confirm the last winner.
                </div>
              </div>
            )}

            {pendingScore === null && pendingPayment === null && !showSetup && !tableAction && (
              <div style={{marginBottom:16}}>
                <div className="mj-cta-row">
                  <button className="mj-cta" onClick={()=>{ setTableAction(null); setActionDraft({}); setTab("score"); }}>Record win</button>
                  <button className="mj-cta-secondary" onClick={()=>{setTableAction("draw");setActionDraft({});}}>Draw</button>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                  {[
                    {id:"false_mj", label:"False MJ"},
                    {id:"chase", label:"Chasing"},
                    {id:"gong", label:"Gong"},
                    {id:"flower", label:"Flowers"},
                  ].map(a=>(
                    <button key={a.id} onClick={()=>{setTableAction(a.id);setActionDraft({});}}
                      style={{padding:"10px 8px",background:"#FFFFFF",border:"0.5px solid var(--mj-line)",
                        borderRadius:12,cursor:"pointer",fontSize:13,fontWeight:700,color:"var(--mj-ink)"}}>
                      {a.label}
                    </button>
                  ))}
                </div>
                <div style={{display:"flex",gap:10}}>
                  {roundHistory.length>0 && (
                    <button onClick={undoLastHand}
                      style={{flex:1,padding:10,background:"none",border:"0.5px solid rgba(220,80,80,0.35)",
                        borderRadius:10,color:"#C23B3B",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                      Undo
                    </button>
                  )}
                  <button onClick={()=>setShowAdjust(v=>!v)}
                    style={{flex:1,padding:10,background:"none",border:"0.5px solid var(--mj-line)",
                      borderRadius:12,color:"var(--mj-muted)",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                    {showAdjust ? "Hide adjust" : "Adjust"}
                  </button>
                  <button onClick={()=>setTableAction("settle")}
                    style={{flex:1,padding:10,background:"none",border:"0.5px solid rgba(183,121,31,0.35)",
                      borderRadius:12,color:"#8A5A12",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                    Finish
                  </button>
                </div>
              </div>
            )}

            {tableAction && tableAction !== "settle" && pendingScore === null && pendingPayment === null && !showScoreSheet && (
              <div style={{marginBottom:16}}>
                <TableExceptionPanel
                  type={tableAction}
                  draft={actionDraft}
                  setDraft={setActionDraft}
                  players={players}
                  game={game}
                  bank={bank}
                  onConfirm={applyException}
                  onCancel={()=>{setTableAction(null);setActionDraft({});}}
                />
              </div>
            )}

            {tableAction==="settle" && (
              <div style={{background:"#FFFFFF",borderRadius:14,border:"1.5px solid rgba(200,146,58,0.5)",
                padding:16,marginBottom:16}}>
                <div style={{fontSize:15,fontWeight:800,color:"var(--mj-ink)",marginBottom:4}}>End night</div>
                <div style={{fontSize:13,color:"var(--mj-muted)",marginBottom:14}}>
                  Who owes whom, then save this night to this phone.
                </div>
                {[...players].sort((a,b)=>b.score-a.score).map(p=>(
                  <div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"5px 0"}}>
                    <span style={{fontSize:14,color:"var(--mj-ink)",fontWeight:600}}>{p.name}</span>
                    <span style={{fontSize:14,fontWeight:800,color:p.score>0?"#8FBC8F":p.score<0?"#E05050":"var(--mj-muted)"}}>
                      {p.score>0?"+":""}{p.score}
                    </span>
                  </div>
                ))}
                <div style={{marginTop:12,paddingTop:12,borderTop:"0.5px solid var(--mj-line)"}}>
                  <div style={{fontSize:11,color:game.color,letterSpacing:1.2,textTransform:"uppercase",fontWeight:700,marginBottom:8}}>Who pays whom</div>
                  {(() => {
                    const transfers = minimizeTransfers(players);
                    const rate = Number(aedPerPoint);
                    if (!transfers.length) {
                      return <div style={{fontSize:13,color:"var(--mj-muted)"}}>Even — nothing to settle</div>;
                    }
                    return transfers.map((t,i)=>(
                      <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",gap:10}}>
                        <span style={{fontSize:13,color:"var(--mj-muted)"}}>{t.fromName} → {t.toName}</span>
                        <span style={{fontSize:13,fontWeight:800,color:game.accent}}>
                          {t.amount} pts{rate>0 ? ` · AED ${(t.amount*rate).toFixed(0)}` : ""}
                        </span>
                      </div>
                    ));
                  })()}
                </div>
                <div style={{marginTop:12,display:"flex",alignItems:"center",gap:10}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,color:"var(--mj-muted)",marginBottom:4}}>AED per point (optional)</div>
                    <input type="number" inputMode="decimal" placeholder="0" value={aedPerPoint}
                      onChange={e=>setAedPerPoint(e.target.value)}
                      style={{width:"100%",padding:"8px 10px",background:"#F4F0E8",border:"1px solid rgba(200,146,58,0.35)",
                        borderRadius:8,color:"var(--mj-ink)",fontSize:14,outline:"none"}}/>
                  </div>
                </div>
                {settleNote && <div style={{marginTop:8,fontSize:12,color:game.accent}}>{settleNote}</div>}
                <button onClick={async()=>{
                  try {
                    const result = await shareSettlementImage({
                      players, transfers: minimizeTransfers(players),
                      aedPerPoint: Number(aedPerPoint) || 0,
                      endedAt: new Date().toISOString(),
                    });
                    setSettleNote(result==="shared"?"Shared":result==="copied"?"Copied image":"Image downloaded");
                    setTimeout(()=>setSettleNote(""), 2200);
                  } catch(e) {
                    setSettleNote(e.message || "Could not share");
                  }
                }}
                  style={{width:"100%",marginTop:12,padding:11,background:"none",
                    border:"0.5px solid rgba(200,146,58,0.45)",borderRadius:10,color:"#7A4E0E",
                    fontSize:13,fontWeight:700,cursor:"pointer"}}>
                  Share settlement image
                </button>
                <div style={{display:"flex",gap:8,marginTop:10}}>
                  <button onClick={()=>endNightAndReset(false)}
                    style={{flex:1,padding:12,background:game.color,border:"none",borderRadius:10,
                      color:"#0E0C0A",fontSize:13,fontWeight:800,cursor:"pointer"}}>
                    Save · new night
                  </button>
                  <button onClick={()=>endNightAndReset(true)}
                    style={{flex:1,padding:12,background:"none",border:"0.5px solid var(--mj-line)",
                      borderRadius:10,color:"var(--mj-muted)",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                    Save · home
                  </button>
                </div>
                <button onClick={()=>{setTableAction(null);setSettleNote("");}}
                  style={{marginTop:8,width:"100%",padding:8,background:"none",border:"none",
                    color:"var(--mj-muted)",fontSize:12,cursor:"pointer"}}>
                  Keep playing
                </button>
              </div>
            )}

            {/* ── ADD ROUND SCORES ── */}
            {showAdjust && <div style={{background:"#FFFFFF",borderRadius:14,border:`0.5px solid ${game.color}30`,padding:16,marginBottom:16}}>
              <div style={{fontSize:13,fontWeight:600,color:game.accent,marginBottom:4}}>Adjust Round {round} scores</div>
              <div style={{fontSize:11,color:"var(--mj-muted)",marginBottom:12}}>
                Enter a score then tap <strong style={{color:"var(--mj-muted)"}}>Pay</strong> to auto-calculate payments, or enter ± manually for each player.
              </div>
              {players.map(p=>(
                <div key={p.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:p.color,flexShrink:0}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,color:"var(--mj-ink)",fontWeight:500}}>{p.name}</div>
                    <div style={{fontSize:10,color:"var(--mj-muted)"}}>{windLabel(p.windId)?.emoji} {windLabel(p.windId)?.label}{p.windId===roundWind?" · round wind":""}</div>
                  </div>
                  {/* Quick Pay button — sets this player as winner and opens payment flow */}
                  <button
                    onClick={()=>{
                      const pts = Number(scoreInputs[p.id]||0);
                      if(pts<=0){ alert("Enter a score first"); return; }
                      setPendingScore({ pts, _winnerId: p.id, _winType: null, _discarderId: null });
                      setPendingPayment(null);
                      setScoreInputs({});
                    }}
                    style={{padding:"5px 10px",background:`${p.color}20`,border:`0.5px solid ${p.color}50`,borderRadius:8,color:p.color,fontSize:11,fontWeight:700,cursor:"pointer",flexShrink:0}}>
                    Pay
                  </button>
                  <input type="number" placeholder="±0" value={scoreInputs[p.id]||""}
                    onChange={e=>setScoreInputs(s=>({...s,[p.id]:e.target.value}))}
                    style={{width:70,padding:"7px 8px",background:"#F4F0E8",border:`1px solid ${p.color}40`,borderRadius:8,color:"var(--mj-ink)",fontSize:14,fontWeight:600,textAlign:"center",outline:"none"}}/>
                </div>
              ))}
              <button onClick={addRound}
                style={{width:"100%",marginTop:8,padding:"11px",background:"var(--mj-line)",border:"0.5px solid var(--mj-line)",borderRadius:10,color:"var(--mj-muted)",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                Confirm manual scores (no payments)
              </button>
            </div>}

            <HandHistoryList history={roundHistory} players={players} accent={game.accent}/>
          </div>
        )}

        {tab==="score"&&(
          <div ref={sheetScrollRef}>
            {tableAction && tableAction !== "settle" ? (
              <TableExceptionPanel
                type={tableAction}
                draft={actionDraft}
                setDraft={setActionDraft}
                players={players}
                game={game}
                bank={bank}
                onConfirm={applyException}
                onCancel={()=>{ setTableAction(null); setActionDraft({}); }}
              />
            ) : (
              <DxbCameraTab
                game={game}
                onScore={handleWizardScore}
                players={players}
                roundWind={roundWind}
                heldDiscard={heldDiscard}
              />
            )}
          </div>
        )}

        {tab==="hands"&&(
          <WikiPanel
            game={game}
            allHands={allHands}
            cats={cats}
            filteredHands={filteredHands}
            handFilter={handFilter}
            setHandFilter={setHandFilter}
            expandedHand={expandedHand}
            setExpandedHand={setExpandedHand}
            isDXB={isDXB}
          />
        )}

        {tab==="you"&&(
          <div>
            <div className="mj-title" style={{fontSize:24,marginBottom:4}}>You</div>
            <div className="mj-meta" style={{marginBottom:16}}>This night, then every night on this phone.</div>
            <div className="mj-card" style={{padding:16,marginBottom:14}}>
              <div className="mj-section-label">Tonight</div>
              {[...players].sort((a,b)=>b.score-a.score).map(p=>(
                <div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"5px 0"}}>
                  <span style={{fontSize:14,color:"var(--mj-ink)",fontWeight:600}}>{p.name}</span>
                  <span style={{fontSize:14,fontWeight:800,color:p.score>0?"#2F7D4A":p.score<0?"#C23B3B":"var(--mj-muted)"}}>
                    {p.score>0?"+":""}{p.score}
                  </span>
                </div>
              ))}
              <div style={{fontSize:12,color:"var(--mj-muted)",marginTop:8}}>
                {roundHistory.length} hand{roundHistory.length!==1?"s":""}
                {bank>0 ? ` · Bank ${bank}` : ""}
              </div>
            </div>
            <div style={{display:"flex",gap:8,marginBottom:18}}>
              <button onClick={()=>{ setTableAction("settle"); setTab("track"); }}
                style={{flex:1,padding:12,background:"var(--mj-ink)",border:"none",borderRadius:12,
                  color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                Finish
              </button>
              <button onClick={fullReset}
                style={{flex:1,padding:12,background:"#FFFFFF",border:"0.5px solid var(--mj-line)",
                  borderRadius:12,color:"var(--mj-ink)",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                New game
              </button>
              {onLeaveRoom && (
                <button onClick={onLeaveRoom}
                  style={{flex:1,padding:12,background:"#FFFFFF",border:"0.5px solid var(--mj-line)",
                    borderRadius:12,color:"var(--mj-muted)",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                  Home
                </button>
              )}
            </div>
            {roundHistory.length>0 && (
              <div style={{display:"flex",gap:8,marginBottom:18}}>
                <button onClick={undoLastHand}
                  style={{flex:1,padding:10,background:"none",border:"0.5px solid rgba(194,59,59,0.35)",
                    borderRadius:10,color:"#C23B3B",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                  Undo last
                </button>
                <button onClick={resetScores}
                  style={{flex:1,padding:10,background:"none",border:"0.5px solid var(--mj-line)",
                    borderRadius:10,color:"var(--mj-muted)",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                  Reset scores
                </button>
              </div>
            )}
            <div className="mj-section-label">Past nights</div>
            <PastNightsList/>
          </div>
        )}

      </div>

      <BottomNav tabs={tabs} active={tab} onChange={setTab}/>
    </div>
  );
}
