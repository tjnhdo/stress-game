
import React, { useCallback, useEffect, useRef, useState } from 'react';

type Lang = 'vi' | 'en' | 'ja' | 'ko' | 'zh';
type Screen = 'home' | 'room' | 'hate' | 'fly';

const DICT: Record<Lang, Record<string, string>> = {
  vi: { app: 'PIXEL XẢ STRESS', sub: 'Chơi 3 phút, nhẹ đầu', home: 'Trang chủ', back: 'Về trang chủ', replay: 'Chơi lại', score: 'ĐIỂM', best: 'KỶ LỤC', hero1: 'PIXEL XẢ STRESS', hero2: 'CHƠI 3 PHÚT,', hero3: 'NHẸ ĐẦU', heroDesc: 'Hôm nay hơi căng? Chọn một game, đập / đập / bay cho đã. Không ai chấm điểm bạn ở đây đâu.', playNow: 'CHƠI NGAY', g1Title: 'ĐẬP PHÒNG', g1Desc: 'Đồ trong phòng đang chờ bạn. Đồ nứt dần rồi vỡ tan, mảnh pixel văng tung tóe.', g1Tag: 'Đập là nhẹ đầu', g2Title: 'ĐẬP THỨ ĐÁNG GHÉT', g2Desc: 'Deadline, email, hóa đơn, kẹt xe... thò lên là đập. Tim và trà sữa là bonus.', g2Tag: 'Xả hết bực bội', g3Title: 'SIÊU NHÂN BẮN QUÁI', g3Desc: 'Siêu nhân bay, bắn laser hạ quái, né bẫy, nhặt sao và tim. Đụng bẫy chỉ mất 1 tim.', g3Tag: 'Bay êm, không chóng mặt', freeOn: 'ĐẬP TỰ DO: BẬT • 1 chạm vỡ, không tính điểm', freeOff: 'ĐẬP TỰ DO • Bấm để bật', pointMode: 'CHẾ ĐỘ ĐIỂM', resumeQ: 'Tiếp tục phòng đang dở?', resumeYes: 'Tiếp tục', resumeNo: 'Phòng mới', hintRoom: 'Bấm vào đồ để đập', hintHate: 'Thấy ghét là đập • Tim / trà sữa = bonus • Tiền giả / người yêu thì đừng đập', hintFly: 'Giữ để bay • Bấm để bắn', relaxOn: 'THƯ GIÃN: BẬT', relaxOff: 'THƯ GIÃN: TẮT', oneHandOn: '1 TAY: BẬT', oneHandOff: '1 TAY: BẬT 1 TAY', breakMsg: 'Nghỉ 1 chút, uống nước nhé?', keepPlaying: 'Chơi tiếp', takeBreak: 'Nghỉ 1 chút', volume: 'Âm lượng', feedback: 'Góp ý cho game', startFly: 'BẮT ĐẦU BAY', pause: 'Tạm dừng', resume: 'Tiếp tục', gameOver: 'HẾT TIM!', gameOverDesc: 'Nghỉ một chút rồi bay tiếp nhé.', combo: 'COMBO', cleared: 'ĐÃ XẢ XONG!', clearedDesc: 'Phòng sạch bong, đầu nhẹ tênh.', dont: 'ĐỪNG ĐẬP!', bonus: '+ BONUS', fake: 'GIẢ • ĐỪNG ĐẬP', rare: 'HIẾM', shield: 'KHIÊN', hearts: 'TIM', stars: 'SAO', shoot: 'BẮN', flyShoot: 'BAY + BẮN', stormOn: 'Sấm: Bật', stormOff: 'Sấm: Tắt', autoShoot: 'Tự bắn: Bật', autoShootOff: 'Tự bắn: Tắt', level: 'LEVEL', distance: 'KHOẢNG CÁCH' },
  en: { app: 'PIXEL STRESS RELIEF', sub: 'Play 3 min, feel lighter', home: 'Home', back: 'Back home', replay: 'Play again', score: 'SCORE', best: 'BEST', hero1: 'PIXEL STRESS RELIEF', hero2: 'PLAY 3 MIN,', hero3: 'FEEL LIGHTER', heroDesc: 'Stressed today? Pick a game, smash / whack / fly it out. No one grades you here.', playNow: 'PLAY NOW', g1Title: 'SMASH ROOM', g1Desc: 'Stuff in the room is waiting. It cracks, then bursts into pixel pieces.', g1Tag: 'Smash to feel light', g2Title: 'WHACK ANNOYING THINGS', g2Desc: 'Deadline, email, bills, traffic... pop up and whack. Hearts and boba are bonus.', g2Tag: 'Let it all out', g3Title: 'SUPERHERO SHOOT MONSTERS', g3Desc: 'Fly, shoot lasers, dodge traps, collect stars and hearts. Trap costs 1 heart.', g3Tag: 'Smooth flight', freeOn: 'FREE SMASH: ON • 1 tap breaks, no score', freeOff: 'FREE SMASH • Tap to turn on', pointMode: 'SCORE MODE', resumeQ: 'Continue unfinished room?', resumeYes: 'Continue', resumeNo: 'New room', hintRoom: 'Tap items to smash', hintHate: 'Whack annoying things • Heart / boba = bonus • Fake money / partner = do not hit', hintFly: 'Hold to fly • Tap to shoot', relaxOn: 'RELAX: ON', relaxOff: 'RELAX: OFF', oneHandOn: '1 HAND: ON', oneHandOff: '1 HAND: ON', breakMsg: 'Take a break, drink some water?', keepPlaying: 'Keep playing', takeBreak: 'Take a break', volume: 'Volume', feedback: 'Give feedback', startFly: 'START FLYING', pause: 'Pause', resume: 'Resume', gameOver: 'OUT OF HEARTS!', gameOverDesc: 'Rest a bit, then fly again.', combo: 'COMBO', cleared: 'ALL CLEAR!', clearedDesc: 'Room is clean, head feels light.', dont: 'DO NOT HIT!', bonus: '+ BONUS', fake: 'FAKE • DO NOT HIT', rare: 'RARE', shield: 'SHIELD', hearts: 'HEARTS', stars: 'STARS', shoot: 'SHOOT', flyShoot: 'FLY + SHOOT', stormOn: 'Storm: On', stormOff: 'Storm: Off', autoShoot: 'Auto-shoot: On', autoShootOff: 'Auto-shoot: Off', level: 'LEVEL', distance: 'DISTANCE' },
  ja: { app: 'ピクセル ストレス解消', sub: '3分遊んで、頭すっきり', home: 'ホーム', back: 'ホームへ', replay: 'もう一度', score: 'スコア', best: 'ベスト', hero1: 'ピクセル ストレス解消', hero2: '3分遊んで、', hero3: '頭すっきり', heroDesc: '今日は疲れた？ゲームを選んで、叩いて・飛んで発散しよう。', playNow: '今すぐ遊ぶ', g1Title: '部屋を壊そう', g1Desc: '部屋の物が待っている。ひびが入って、パッと割れる。', g1Tag: '叩けばすっきり', g2Title: 'イライラを叩こう', g2Desc: '締切、メール、請求書、渋滞…出たら叩く。ハートとタピオカはボーナス。', g2Tag: '全部発散', g3Title: 'ヒーローでモンスター退治', g3Desc: '飛んで、レーザーで倒して、罠をよけて、星とハートを集めよう。', g3Tag: 'ゆったり飛行', freeOn: 'フリー: ON • 1タップで壊れる', freeOff: 'フリー • タップでON', pointMode: 'スコアモード', resumeQ: '途中の部屋を続ける？', resumeYes: '続ける', resumeNo: '新しい部屋', hintRoom: '物をタップして壊そう', hintHate: 'イライラは叩く • ハート / タピオカ = ボーナス', hintFly: '長押しで上昇 • タップで撃つ', relaxOn: 'リラックス: ON', relaxOff: 'リラックス: OFF', oneHandOn: '片手: ON', oneHandOff: '片手: ON', breakMsg: '少し休んで、水を飲もう？', keepPlaying: '続ける', takeBreak: '休む', volume: '音量', feedback: 'フィードバック', startFly: '飛び立つ', pause: '一時停止', resume: '再開', gameOver: 'ハート切れ！', gameOverDesc: '少し休んで、また飛ぼう。', combo: 'コンボ', cleared: 'クリア！', clearedDesc: '部屋がきれいになった。', dont: '叩かないで！', bonus: '+ ボーナス', fake: '偽物 • 叩かない', rare: 'レア', shield: 'シールド', hearts: 'ハート', stars: 'スター', shoot: '撃つ', flyShoot: '飛ぶ + 撃つ', stormOn: '嵐: ON', stormOff: '嵐: OFF', autoShoot: '自動射撃: ON', autoShootOff: '自動射撃: OFF', level: 'レベル', distance: '距離' },
  ko: { app: '픽셀 스트레스 해소', sub: '3분 놀고 머리 가볍게', home: '홈', back: '홈으로', replay: '다시 하기', score: '점수', best: '최고', hero1: '픽셀 스트레스 해소', hero2: '3분 놀고,', hero3: '머리 가볍게', heroDesc: '오늘 좀 힘들었어? 게임 하나 골라서 때리고 날려버려.', playNow: '지금 놀기', g1Title: '방 부수기', g1Desc: '방 물건이 기다리고 있어. 금이 가다가 픽셀로 터져.', g1Tag: '부수면 가벼워', g2Title: '짜증나는 것 때리기', g2Desc: '마감, 메일, 청구서, 교통체증... 올라오면 때려. 하트와 버블티는 보너스.', g2Tag: '다 풀어버려', g3Title: '슈퍼히어로 괴물 사냥', g3Desc: '날고, 레이저로 잡고, 함정 피하고, 별과 하트 모아.', g3Tag: '편안한 비행', freeOn: '프리: 켜짐 • 1번 터치로 파괴', freeOff: '프리 • 눌러서 켜기', pointMode: '점수 모드', resumeQ: '하던 방 이어할까?', resumeYes: '이어하기', resumeNo: '새 방', hintRoom: '물건을 눌러 부숴', hintHate: '짜증은 때려 • 하트 / 버블티 = 보너스', hintFly: '꾹 눌러 날기 • 눌러서 쏘기', relaxOn: '휴식: 켜짐', relaxOff: '휴식: 꺼짐', oneHandOn: '한 손: 켜짐', oneHandOff: '한 손: 켜짐', breakMsg: '잠깐 쉬고 물 마실까?', keepPlaying: '계속 하기', takeBreak: '쉬기', volume: '볼륨', feedback: '피드백', startFly: '날기 시작', pause: '일시정지', resume: '계속', gameOver: '하트 소진!', gameOverDesc: '잠깐 쉬고 다시 날아.', combo: '콤보', cleared: '클리어!', clearedDesc: '방이 깨끗해졌어.', dont: '때리지 마!', bonus: '+ 보너스', fake: '가짜 • 때리지 마', rare: '희귀', shield: '실드', hearts: '하트', stars: '별', shoot: '쏘기', flyShoot: '날기 + 쏘기', stormOn: '폭풍: 켜짐', stormOff: '폭풍: 꺼짐', autoShoot: '자동 발사: 켜짐', autoShootOff: '자동 발사: 꺼짐', level: '레벨', distance: '거리' },
  zh: { app: '像素解压', sub: '玩3分钟，头脑轻松', home: '首页', back: '回首页', replay: '再玩一次', score: '分数', best: '最高', hero1: '像素解压', hero2: '玩3分钟，', hero3: '头脑轻松', heroDesc: '今天有点累？选个游戏，砸 / 打 / 飞，发泄一下。', playNow: '马上玩', g1Title: '砸房间', g1Desc: '房间里的东西在等你。先裂开，再碎成像素。', g1Tag: '砸了就轻松', g2Title: '打讨厌的东西', g2Desc: '截止、邮件、账单、堵车…冒出来就打。爱心和奶茶是奖励。', g2Tag: '全部发泄', g3Title: '超人打怪', g3Desc: '飞、射激光打怪、躲陷阱、捡星星和爱心。碰陷阱只扣1颗心。', g3Tag: '平稳飞行', freeOn: '自由砸: 开 • 点1下就碎', freeOff: '自由砸 • 点一下开启', pointMode: '计分模式', resumeQ: '继续未完成的房间？', resumeYes: '继续', resumeNo: '新房间', hintRoom: '点物品来砸', hintHate: '讨厌就打 • 爱心 / 奶茶 = 奖励', hintFly: '按住飞 • 点一下射击', relaxOn: '放松: 开', relaxOff: '放松: 关', oneHandOn: '单手: 开', oneHandOff: '单手: 开', breakMsg: '休息一下，喝点水？', keepPlaying: '继续玩', takeBreak: '休息一下', volume: '音量', feedback: '反馈', startFly: '开始飞', pause: '暂停', resume: '继续', gameOver: '没心了！', gameOverDesc: '休息一下，再飞吧。', combo: '连击', cleared: '通关！', clearedDesc: '房间干净了，头也轻了。', dont: '别打！', bonus: '+ 奖励', fake: '假的 • 别打', rare: '稀有', shield: '护盾', hearts: '爱心', stars: '星星', shoot: '射击', flyShoot: '飞 + 射', stormOn: '雷暴: 开', stormOff: '雷暴: 关', autoShoot: '自动射击: 开', autoShootOff: '自动射击: 关', level: '等级', distance: '距离' },
};
const t = (lang: Lang, k: string) => DICT[lang][k] ?? DICT.vi[k] ?? k;
const LANGS: { id: Lang; label: string }[] = [{ id: 'vi', label: 'Tiếng Việt' }, { id: 'en', label: 'English' }, { id: 'ja', label: '日本語' }, { id: 'ko', label: '한국어' }, { id: 'zh', label: '中文' }];

function useSound(enabled: boolean, volume: number) {
  const ctx = useRef<AudioContext | null>(null);
  const play = useCallback((kind: string) => {
    if (!enabled) return;
    try {
      if (!ctx.current) ctx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const ac = ctx.current; if (ac.state === 'suspended') ac.resume();
      const master = ac.createGain(); master.gain.value = Math.max(0, Math.min(1, volume / 100)); master.connect(ac.destination);
      const o = ac.createOscillator(); const g = ac.createGain(); o.connect(g); g.connect(master);
      const now = ac.currentTime;
      o.type = kind === 'boom' ? 'sawtooth' : 'square';
      o.frequency.setValueAtTime(kind === 'boom' ? 120 : kind === 'gold' ? 880 : 440, now);
      g.gain.setValueAtTime(0.18, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      o.start(now); o.stop(now + 0.2);
    } catch {}
  }, [enabled, volume]);
  return play;
}
function vibrateIt(enabled: boolean, ms: number) { if (!enabled) return; try { (navigator as any).vibrate?.(ms); } catch {} }
function ShortHint({ text }: { text: string }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return <button onClick={() => setHidden(false)} className="pixel-btn ml-auto flex h-10 w-10 items-center justify-center bg-[#FFC93C] text-lg font-black text-black">?</button>;
  return <div className="flex items-center gap-2 bg-black/70 px-3 py-2 text-[clamp(11px,0.9vw,18px)] font-bold text-white"><span>{text}</span><button onClick={() => setHidden(true)} className="pixel-btn ml-auto flex h-8 w-8 shrink-0 items-center justify-center bg-white text-sm font-black text-black">?</button></div>;
}
function GameShell({ title, onHome, children }: { title: string; onHome: () => void; children: React.ReactNode }) {
  return <main className="mx-auto w-[94vw] max-w-[100vw] px-3 pb-10 sm:px-5 min-[1600px]:w-[80vw] min-[1600px]:max-w-[3000px]"><div className="mb-3 flex items-center gap-2"><button onClick={onHome} className="pixel-btn bg-white px-4 py-2 text-sm font-black text-black">← Trang chủ</button><h2 className="font-pixel text-[13px] text-white">{title}</h2></div>{children}</main>;
}


// ---------- GAME 1: SMASH ROOM - ACTION ----------
type RoomItem = { id: string; emoji: string; name: string; hp: number; hits: number; color: string };
const ROOM_DEFS = (): RoomItem[] => [
  { id: 'tv', emoji: '📺', name: 'TV', hp: 3, hits: 0, color: '#2E6BFF' },
  { id: 'sofa', emoji: '🛋️', name: 'Sofa', hp: 4, hits: 0, color: '#E63B2E' },
  { id: 'vase', emoji: '🏺', name: 'Bình', hp: 2, hits: 0, color: '#8B5CF6' },
  { id: 'laptop', emoji: '💻', name: 'Laptop', hp: 3, hits: 0, color: '#3ECF6A' },
  { id: 'lamp', emoji: '💡', name: 'Đèn', hp: 2, hits: 0, color: '#FFC93C' },
  { id: 'plant', emoji: '🪴', name: 'Chậu cây', hp: 2, hits: 0, color: '#3ECF6A' },
  { id: 'clock', emoji: '⏰', name: 'Đồng hồ', hp: 2, hits: 0, color: '#FF9F1C' },
  { id: 'mug', emoji: '☕', name: 'Cốc', hp: 1, hits: 0, color: '#FF6B9D' },
  { id: 'chair', emoji: '🪑', name: 'Ghế', hp: 3, hits: 0, color: '#9AA3B2' },
];
type Particle = { id: number; x: number; y: number; dx: number; dy: number; color: string; size: number; rot: number };
type Floater = { id: number; x: number; y: number; text: string; color: string };
function SmashRoom({ play, lang, vibrate }: { play: (k: string) => void; lang: Lang; vibrate: boolean }) {
  const [freeMode, setFreeMode] = useState(false);
  const [items, setItems] = useState<RoomItem[]>(() => ROOM_DEFS());
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [showResume, setShowResume] = useState(false);
  const [best, setBest] = useState(() => Number(localStorage.getItem('psg_room_best') || 0));
  const [particles, setParticles] = useState<Particle[]>([]);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const [hammer, setHammer] = useState<{ x: number; y: number; key: number } | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [lastHit, setLastHit] = useState<string | null>(null);
  const [flashId, setFlashId] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pidRef = useRef(1);
  useEffect(() => { try { const raw = localStorage.getItem('psg_room_inprogress'); if (raw) { const d = JSON.parse(raw); if (d && Array.isArray(d.items) && d.items.length) setShowResume(true); } } catch {} }, []);
  const saveProgress = (its: RoomItem[], sc: number) => { try { localStorage.setItem('psg_room_inprogress', JSON.stringify({ items: its.map(i => ({ id: i.id, hits: i.hits })), score: sc })); } catch {} };
  const resume = () => { try { const d = JSON.parse(localStorage.getItem('psg_room_inprogress') || '{}'); const base = ROOM_DEFS(); const merged = base.map(b => { const f = (d.items || []).find((x: any) => x.id === b.id); return f ? { ...b, hits: f.hits } : b; }); setItems(merged); setScore(d.score || 0); } catch {} setShowResume(false); };
  const fresh = () => { setItems(ROOM_DEFS()); setScore(0); setCombo(0); setShowResume(false); setParticles([]); setFloaters([]); try { localStorage.removeItem('psg_room_inprogress'); } catch {} };
  const spawnBurst = (x: number, y: number, baseColor: string) => {
    const palette = [baseColor, '#FFC93C', '#E63B2E', '#fff', '#1A1A22', '#3ECF6A'];
    const list: Particle[] = Array.from({ length: 18 }, (_, i) => { const ang = (i / 18) * Math.PI * 2 + Math.random() * 0.6; const dist = 55 + Math.random() * 95; return { id: pidRef.current++, x, y, dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist - 42 - Math.random() * 40, color: palette[i % palette.length], size: 7 + Math.random() * 10, rot: (Math.random() * 360 - 180) }; });
    setParticles(p => [...p, ...list]);
    setTimeout(() => setParticles(p => p.filter(pt => !list.some(l => l.id === pt.id))), 800);
  };
  const hit = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget; const wrap = wrapRef.current; if (!wrap) return;
    const wr = wrap.getBoundingClientRect(); const br = btn.getBoundingClientRect();
    const x = br.left - wr.left + br.width / 2; const y = br.top - wr.top + br.height / 2;
    const it = items.find(v => v.id === id); if (!it) return;
    const eff = freeMode ? 1 : it.hp; const willBreak = it.hits + 1 >= eff;
    setHammer({ x, y: y - 6, key: Date.now() }); setLastHit(id); setFlashId(id);
    setTimeout(() => setFlashId(null), 220); setTimeout(() => setHammer(null), 340);
    if (willBreak) { spawnBurst(x, y, it.color); setShakeKey(k => k + 1); play('boom'); vibrateIt(vibrate, 35); } else { play('pop'); vibrateIt(vibrate, 12); }
    const gained = freeMode ? 0 : 10 + Math.min(40, combo * 2);
    if (!freeMode && gained > 0) { const fid = pidRef.current++; setFloaters(f => [...f, { id: fid, x, y: y - 52, text: `+${gained}`, color: '#FFC93C' }]); setTimeout(() => setFloaters(f => f.filter(v => v.id !== fid)), 980); }
    setItems(prev => { const next = prev.map(v => v.id === id ? { ...v, hits: Math.min(eff, v.hits + 1) } : v); if (!freeMode) saveProgress(next, score + gained); if (next.every(v => v.hits >= (freeMode ? 1 : v.hp))) { if (!freeMode) { const total = score + gained; setBest(b => { const nb = Math.max(b, total); localStorage.setItem('psg_room_best', String(nb)); return nb; }); try { localStorage.removeItem('psg_room_inprogress'); } catch {} } } return next; });
    if (!freeMode) { setScore(s => s + gained); setCombo(c => c + 1); }
  };
  const left = items.filter(i => i.hits < (freeMode ? 1 : i.hp)).length; const done = left === 0;
  return <div>
    <ShortHint text={t(lang, 'hintRoom')} />
    <div className="mt-2 flex flex-wrap gap-2">
      <button onClick={() => { setFreeMode(v => !v); setItems(ROOM_DEFS()); setScore(0); setCombo(0); }} className={`pixel-btn px-4 py-3 font-pixel text-[11px] ${freeMode ? 'bg-[#3ECF6A] text-black' : 'bg-[#FFC93C] text-black'}`}>{freeMode ? t(lang, 'freeOn') : t(lang, 'freeOff')}</button>
      <button onClick={fresh} className="pixel-btn bg-white px-4 py-3 font-pixel text-[11px] text-black">{t(lang, 'pointMode')}</button>
      <span className="bg-white/10 px-3 py-2 text-xs font-black text-white">🔨 Búa đập • ♥ HP • Nứt dần • Văng mảnh</span>
    </div>
    {showResume && <div className="mt-2 border-4 border-black bg-[#FFF6D6] p-3 text-black"><p className="font-black">{t(lang, 'resumeQ')}</p><div className="mt-2 flex gap-2"><button onClick={resume} className="pixel-btn bg-[#3ECF6A] px-4 py-2 font-black">{t(lang, 'resumeYes')}</button><button onClick={fresh} className="pixel-btn bg-white px-4 py-2 font-black">{t(lang, 'resumeNo')}</button></div></div>}
    <div className="mt-3 flex flex-wrap gap-3"><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'score')}: <span className="score-vw text-[#FFC93C]">{freeMode ? '—' : score}</span></span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'combo')}: {combo} {combo >= 3 ? '🔥' : ''}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'best')}: {best}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">Còn: {left} món</span></div>
    {done ? <div className="mt-4 border-4 border-black bg-[#FFFEF2] p-5 text-center text-black"><h3 className="font-pixel text-[13px]">{t(lang, 'cleared')}</h3><p className="mt-2 font-bold">{t(lang, 'clearedDesc')} {freeMode ? '' : `+ ${score} điểm`}</p><button onClick={fresh} className="pixel-btn mt-3 bg-[#FFC93C] px-5 py-3 font-black">{t(lang, 'replay')}</button></div> : null}
    <div ref={wrapRef} key={shakeKey} className={`room-floor relative mt-4 overflow-hidden rounded-none border-4 border-black p-3 sm:p-4 ${shakeKey ? 'shake-hard' : ''}`}>
      <div className="mb-3 flex items-center justify-between"><span className="bg-black/60 px-2 py-1 text-[11px] font-black">🏠 PHÒNG • Bấm đồ để đập — càng đập càng đã</span><span className="bg-black/60 px-2 py-1 text-[11px] font-black">🔨 ĐANG CẦM BÚA</span></div>
      <div className="grid grid-cols-3 gap-3">
        {items.map(it => { const hp = freeMode ? 1 : it.hp; const broken = it.hits >= hp; const crack = it.hits / hp; const isHit = lastHit === it.id; const isFlash = flashId === it.id; return <button key={it.id} onClick={(e) => hit(it.id, e)} className={`hit-72 pixel-box relative flex min-h-[118px] flex-col items-center justify-center gap-1 overflow-hidden sm:min-h-[148px] ${broken ? 'bg-[#1A1A22]' : 'bg-[#F2D8A7]'} ${isFlash ? 'brightness-150' : ''} ${crack >= 0.5 && !broken ? 'crack-2' : crack > 0 && !broken ? 'crack-1' : ''}`} style={{ transform: broken ? 'none' : crack >= 0.5 ? 'rotate(1.5deg)' : crack > 0 ? 'rotate(-1deg)' : 'none', filter: broken ? 'none' : `brightness(${1 - crack * 0.12})` }}>
          {broken ? <><span className="sparkle-pop text-[52px] leading-none sm:text-[64px]">💥</span><span className="mt-1 bg-black px-2 py-1 text-[11px] font-black text-[#FFC93C]">VỠ RỒI!</span><span className="mt-1 flex gap-1">{[0,1,2,3,4].map(i => <span key={i} className="block h-[10px] w-[10px] border-2 border-black" style={{ background: ['#FFC93C','#E63B2E','#fff',it.color,'#3ECF6A'][i] }} />)}</span></> : <>
            <span className={`text-[44px] leading-none sm:text-[58px] ${isHit ? 'whack-squash' : ''}`}>{it.emoji}</span>
            <span className="text-xs font-black text-black">{it.name}</span>
            <span className="flex items-center gap-1">{Array.from({ length: hp }).map((_, i) => <span key={i} className={`block h-[10px] w-[10px] border-2 border-black ${i < hp - it.hits ? 'bg-[#E63B2E]' : 'bg-black/20'}`} />)}<span className="ml-1 text-[11px] font-black text-black">♥ {Math.max(0, hp - it.hits)}/{hp}</span></span>
            {crack > 0 && <span className="absolute left-1 top-1 bg-black px-1 py-0.5 text-[10px] font-black text-[#FFC93C]">{crack >= 0.5 ? '⚡ NỨT NẶNG!' : '〰️ NỨT RỒI'}</span>}
            {crack > 0 && <svg className="pixel-crack" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 8 L32 32 L22 44 L42 70 L34 92" stroke="#000" strokeWidth="3" fill="none" />{crack >= 0.5 && <path d="M82 6 L70 30 L84 44 L60 72 L70 94" stroke="#000" strokeWidth="3" fill="none" />}</svg>}
          </>}
        </button>; })}
      </div>
      {hammer && <><span className="hammer-hit" style={{ left: hammer.x, top: hammer.y }}>🔨</span><span className="impact-ring" style={{ left: hammer.x, top: hammer.y }} /><span className="impact-flash" style={{ left: hammer.x, top: hammer.y }} /></>}
      {particles.map(p => <span key={p.id} className="debris" style={{ left: p.x, top: p.y, width: p.size, height: p.size, background: p.color, border: '2px solid #000', ['--dx' as any]: `${p.dx}px`, ['--dy' as any]: `${p.dy}px`, ['--rot' as any]: `${p.rot}deg` }} />)}
      {floaters.map(f => <span key={f.id} className="floater" style={{ left: f.x, top: f.y, color: f.color, fontSize: 22 }}>{f.text}</span>)}
    </div>
    <p className="mt-3 text-sm font-bold text-[#c9b8ff]">Đập 1 cái: nứt + búa bổ xuống + rung nhẹ. Đập đủ HP: 💥 nổ, 18 mảnh pixel văng ra, + điểm bay lên. Đồ lớn cần nhiều lần.</p>
  </div>;
}

// ---------- GAME 2: WHACK - ACTION ----------
type HateSpawn = { id: number; kind: 'hate' | 'bonus' | 'dont' | 'fake' | 'gold'; emoji: string; label: string; born: number };
function HateGame({ play, lang, vibrate }: { play: (k: string) => void; lang: Lang; vibrate: boolean }) {
  const [score, setScore] = useState(0); const [level, setLevel] = useState(1); const [best, setBest] = useState(() => Number(localStorage.getItem('psg_hate_best') || 0));
  const [holes, setHoles] = useState<(HateSpawn | null)[]>(Array(9).fill(null)); const [frenzy, setFrenzy] = useState(false); const [msg, setMsg] = useState('');
  const [particles, setParticles] = useState<Particle[]>([]); const [floaters, setFloaters] = useState<Floater[]>([]); const [hammer, setHammer] = useState<{ x: number; y: number; key: number } | null>(null); const [shakeKey, setShakeKey] = useState(0); const [flashRed, setFlashRed] = useState(false); const [squash, setSquash] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null); const idRef = useRef(1); const streakRef = useRef(0); const pidRef = useRef(1000); const scoreRef = useRef(0); scoreRef.current = score;
  useEffect(() => { const speed = Math.max(520, 1150 - level * 70); const iv = window.setInterval(() => { setHoles(prev => { const next = [...prev]; const empty = next.map((x, i) => x ? -1 : i).filter(i => i >= 0); if (!empty.length) return prev; const idx = empty[Math.floor(Math.random() * empty.length)]; const r = Math.random(); let s: HateSpawn; const nid = idRef.current++; if (r < 0.58) { const hates = [{ e: '📄', l: 'Deadline' }, { e: '📧', l: 'Email' }, { e: '🧾', l: 'Hóa đơn' }, { e: '🔔', l: 'Thông báo' }, { e: '🚗', l: 'Kẹt xe' }]; const h = hates[Math.floor(Math.random() * hates.length)]; s = { id: nid, kind: 'hate', emoji: h.e, label: h.l, born: Date.now() }; } else if (r < 0.74) { const b = [{ e: '❤️', l: 'Tim' }, { e: '🧋', l: 'Trà sữa' }, { e: '👍', l: 'Like' }][Math.floor(Math.random() * 3)]; s = { id: nid, kind: 'bonus', emoji: b.e, label: b.l, born: Date.now() }; } else if (r < 0.84) { s = { id: nid, kind: 'gold', emoji: '⭐', label: 'Vàng hiếm', born: Date.now() }; } else if (r < 0.92) { s = { id: nid, kind: 'fake', emoji: '💵', label: 'Tiền giả', born: Date.now() }; } else { s = { id: nid, kind: 'dont', emoji: '💑', label: 'Người yêu', born: Date.now() }; } next[idx] = s; setTimeout(() => { setHoles(p => p.map(x => x && x.id === nid ? null : x)); }, 1450); return next; }); }, speed); return () => window.clearInterval(iv); }, [level]);
  const burst = (x: number, y: number, good: boolean) => { const pal = good ? ['#FFC93C', '#3ECF6A', '#fff', '#FF9F1C'] : ['#E63B2E', '#1A1A22', '#9AA3B2', '#fff']; const list: Particle[] = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + Math.random(); const d = 40 + Math.random() * 70; return { id: pidRef.current++, x, y, dx: Math.cos(a) * d, dy: Math.sin(a) * d - 36, color: pal[i % pal.length], size: 6 + Math.random() * 8, rot: Math.random() * 300 - 150 }; }); setParticles(p => [...p, ...list]); setTimeout(() => setParticles(p => p.filter(v => !list.some(l => l.id === v.id))), 750); };
  const whack = (i: number, e: React.MouseEvent<HTMLButtonElement>) => { const s = holes[i]; const wrap = wrapRef.current; const br = e.currentTarget.getBoundingClientRect(); const wr = wrap?.getBoundingClientRect(); const x = wr ? br.left - wr.left + br.width / 2 : br.width / 2; const y = wr ? br.top - wr.top + 46 : 46; setHammer({ x, y, key: Date.now() }); setSquash(i); setTimeout(() => setSquash(null), 240); setTimeout(() => setHammer(null), 330); if (!s) { setMsg('Hụt rồi, không sao!'); return; } setHoles(prev => { const n = [...prev]; n[i] = null; return n; }); if (s.kind === 'hate') { const g = 10; setScore(v => v + g); streakRef.current += 1; setMsg('💥 Đập trúng! +10'); play('pop'); vibrateIt(vibrate, 15); burst(x, y, true); const fid = pidRef.current++; setFloaters(f => [...f, { id: fid, x, y: y - 20, text: `+${g}`, color: '#FFC93C' }]); setTimeout(() => setFloaters(f => f.filter(v => v.id !== fid)), 900); if (streakRef.current >= 3) { setFrenzy(true); setMsg('FRENZY! 🔥 Đập liên tục đi!'); setTimeout(() => setFrenzy(false), 2600); } if ((scoreRef.current + g) % 100 === 0) setLevel(l => l + 1); } else if (s.kind === 'bonus') { setScore(v => v + 15); setMsg('✅ + BONUS • Hồi stress'); play('gold'); burst(x, y, true); } else if (s.kind === 'gold') { setScore(v => v + 25); setMsg('⭐ HIẾM +25!'); play('gold'); burst(x, y, true); } else if (s.kind === 'fake') { setScore(v => Math.max(0, v - 20)); setMsg('⛔ Tiền GIẢ — đừng đập! -20'); play('boom'); setFlashRed(true); setShakeKey(k => k + 1); setTimeout(() => setFlashRed(false), 320); burst(x, y, false); } else { setScore(v => Math.max(0, v - 20)); setMsg('⛔ ĐỪNG ĐẬP người yêu! -20'); play('boom'); setFlashRed(true); setShakeKey(k => k + 1); setTimeout(() => setFlashRed(false), 320); } setBest(b => { const nb = Math.max(b, scoreRef.current + 10); localStorage.setItem('psg_hate_best', String(nb)); return nb; }); };
  return <div>
    <ShortHint text={t(lang, 'hintHate')} />
    <div className="mt-2 flex flex-wrap gap-2"><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'score')}: <span className="score-vw text-[#FFC93C]">{score}</span></span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'level')}: {level}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'best')}: {best}</span>{frenzy && <span className="frenzy-pulse bg-[#E63B2E] px-3 py-2 font-black">FRENZY 🔥</span>}</div>
    {msg && <p className="mt-2 font-black text-white">{msg}</p>}
    <div ref={wrapRef} key={shakeKey} className={`relative mt-3 ${shakeKey ? 'shake-hard' : ''} ${flashRed ? 'ring-4 ring-[#E63B2E]' : ''}`}>
      <div className="grid grid-cols-3 gap-3">{holes.map((h, i) => <button key={i} onClick={(e) => whack(i, e)} className={`hit-72 pixel-box relative flex h-[118px] flex-col items-center justify-center overflow-hidden sm:h-[138px] ${h?.kind === 'fake' ? 'bg-[#9AA3B2]' : h?.kind === 'dont' ? 'bg-[#FFD6D6]' : 'bg-[#2A214F]'}`}><span className="absolute bottom-0 h-[18px] w-full bg-[#7A4A21] border-t-4 border-black" /><span className="text-[10px] font-black text-white/50">LỖ {i + 1}</span>{h ? <span className={`hole-pop flex flex-col items-center ${squash === i ? 'whack-squash' : ''}`}><span className="text-[46px] leading-none drop-shadow-[0_4px_0_rgba(0,0,0,.4)]">{h.emoji}</span><span className="mt-1 bg-black/70 px-2 py-0.5 text-xs font-black text-white">{h.label}</span>{h.kind === 'fake' ? <><span className="mt-1 bg-black px-2 py-1 text-[11px] font-black text-white">❌ GIẢ • ĐỪNG ĐẬP</span><span className="text-[26px]">✖️</span></> : null}{h.kind === 'dont' ? <span className="mt-1 bg-[#E63B2E] px-2 py-1 text-[11px] font-black text-white">⛔ ĐỪNG ĐẬP</span> : null}{h.kind === 'bonus' ? <span className="mt-1 bg-[#3ECF6A] px-2 py-1 text-[11px] font-black text-black">✅ + BONUS</span> : null}{h.kind === 'gold' ? <span className="mt-1 bg-[#FFC93C] px-2 py-1 text-[11px] font-black text-black">⭐ HIẾM +25</span> : null}</span> : <span className="text-white/20 text-2xl">•</span>}</button>)}</div>
      {hammer && <><span className="hammer-hit" style={{ left: hammer.x, top: hammer.y }}>🔨</span><span className="impact-ring" style={{ left: hammer.x, top: hammer.y }} /></>}
      {particles.map(p => <span key={p.id} className="debris" style={{ left: p.x, top: p.y, width: p.size, height: p.size, background: p.color, border: '2px solid #000', ['--dx' as any]: `${p.dx}px`, ['--dy' as any]: `${p.dy}px`, ['--rot' as any]: `${p.rot}deg` }} />)}
      {floaters.map(f => <span key={f.id} className="floater" style={{ left: f.x, top: f.y, color: f.color, fontSize: 22 }}>{f.text}</span>)}
    </div>
    <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold"><span className="bg-[#9AA3B2] px-2 py-1 text-black">Tiền Giả: nền XÁM + X đỏ + chữ GIẢ</span><span className="bg-[#FFC93C] px-2 py-1 text-black">Tiền Thật không có trong game này</span></div>
    <p className="mt-2 text-sm font-bold text-[#c9b8ff]">Thấy ghét là đập: búa bổ xuống, mảnh văng, + điểm bay lên. Đập nhầm Tiền Giả / Người Yêu: màn hình rung + đỏ, -20. Phân biệt bằng icon + chữ, không chỉ màu.</p>
  </div>;
}

// ---------- GAME 3: FLY / SHOOT - ACTION (canvas) ----------
function FlyGame({ play, lang, vibrate }: { play: (k: string) => void; lang: Lang; vibrate: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'paused' | 'over'>('idle');
  const [relax, setRelax] = useState(true); const [oneHand, setOneHand] = useState(false); const [stormOn, setStormOn] = useState(true); const [autoShoot, setAutoShoot] = useState(true);
  const [hud, setHud] = useState({ score: 0, dist: 0, hearts: 3, kills: 0, stars: 0 }); const [best, setBest] = useState(() => Number(localStorage.getItem('psg_fly_best') || 0));
  const stateRef = useRef<any>(null); const holdingRef = useRef(false); const phaseRef = useRef(phase); phaseRef.current = phase; const relaxRef = useRef(relax); relaxRef.current = relax; const oneHandRef = useRef(oneHand); oneHandRef.current = oneHand; const autoRef = useRef(autoShoot); autoRef.current = autoShoot; const stormRef = useRef(stormOn); stormRef.current = stormOn;
  const start = () => { const c = canvasRef.current; if (!c) return; stateRef.current = { y: 200, vy: 0, score: 0, dist: 0, hearts: 3, bullets: [], ents: [], parts: [], pops: [], t: 0, shootCd: 0, spawnT: 0, shake: 0, flash: 0, bolt: null as any, cloudX: 0, hillX: 0, flap: 0, bossHp: 0 }; setHud({ score: 0, dist: 0, hearts: 3, kills: 0, stars: 0 }); setPhase('playing'); };
  const shoot = () => { const s = stateRef.current; if (!s || phaseRef.current !== 'playing') return; s.bullets.push({ x: 168, y: s.y, vx: 560 }); play('pop'); };
  useEffect(() => { if (phase !== 'playing') return; let raf = 0; let last = performance.now(); const loop = (now: number) => { const dt = Math.min(0.033, (now - last) / 1000); last = now; const c = canvasRef.current; if (!c) { raf = requestAnimationFrame(loop); return; } const ctx = c.getContext('2d'); if (!ctx) return; const s = stateRef.current; if (!s) return; const W = c.width, H = c.height; s.t += dt; s.flap += dt * 6; const speed = Math.min(2.1, 1 + s.dist / 900); const baseV = (relaxRef.current ? 165 : 210) * speed; s.dist += baseV * dt * 0.12; // physics - gentle, no dizziness
    if (oneHandRef.current) { s.y += Math.sin(s.t * 2.2) * 42 * dt; s.vy = 0; } else if (holdingRef.current) { s.vy -= 820 * dt; } else { s.vy += 520 * dt; } s.vy = Math.max(-260, Math.min(300, s.vy)); s.y += s.vy * dt; s.y = Math.max(36, Math.min(H - 42, s.y));
    s.shootCd -= dt; if (autoRef.current && s.shootCd <= 0) { s.bullets.push({ x: 168, y: s.y, vx: 560 }); s.shootCd = 0.38; }
    s.spawnT -= dt; if (s.spawnT <= 0) { s.spawnT = relaxRef.current ? 0.95 : 0.72; const roll = Math.random(); const y = 56 + Math.random() * (H - 110); if (!relaxRef.current && s.dist > 55 && s.bossHp <= 0 && Math.random() < 0.08) { s.ents.push({ kind: 'boss', mk: '🐲', x: W + 90, y: H / 2, hp: 6, vx: 65 }); s.bossHp = 6; } else if (roll < 0.32) { const mks = ['🐦', '🦇', '👻', '🐲']; s.ents.push({ kind: 'monster', mk: mks[Math.floor(Math.random() * mks.length)], x: W + 40, y, hp: 1, vx: baseV + 30 }); } else if (roll < 0.48) { s.ents.push({ kind: 'star', mk: '⭐', x: W + 40, y, hp: 1, vx: baseV }); } else if (roll < 0.58) { s.ents.push({ kind: 'heart', mk: '❤️', x: W + 40, y, hp: 1, vx: baseV }); } else if (!relaxRef.current && roll < 0.76) { s.ents.push({ kind: 'trap', mk: '💣', x: W + 40, y, hp: 1, vx: baseV + 10 }); } else if (!relaxRef.current && roll < 0.82) { s.ents.push({ kind: 'trap', mk: '⚡', x: W + 40, y, hp: 1, vx: baseV + 10 }); } }
    // bullets
    s.bullets.forEach((b: any) => { b.x += b.vx * dt; b.trail = (b.trail || 0) + dt; });
    s.bullets = s.bullets.filter((b: any) => b.x < W + 30);
    // lightning
    if (stormRef.current && !relaxRef.current && Math.random() < 0.006) { s.bolt = { x: 120 + Math.random() * (W - 200), life: 0.28 }; s.flash = 0.22; play('boom'); }
    if (s.bolt) { s.bolt.life -= dt; if (s.bolt.life <= 0) s.bolt = null; } if (s.flash > 0) s.flash -= dt;
    // collisions bullets vs ents
    s.bullets.forEach((b: any) => { s.ents.forEach((e: any) => { if (e.hp <= 0) return; const dx = Math.abs(b.x - e.x), dy = Math.abs(b.y - e.y); const hitR = e.kind === 'boss' ? 58 : 30; if (dx < hitR && dy < 30) { b.x = W + 99; if (e.kind === 'monster' || e.kind === 'boss') { e.hp -= 1; for (let i = 0; i < 12; i++) s.parts.push({ x: e.x, y: e.y, vx: (Math.random() - 0.5) * 260, vy: (Math.random() - 0.5) * 260 - 40, life: 0.55, color: ['#FFC93C', '#E63B2E', '#fff', '#8B5CF6'][i % 4], size: 5 + Math.random() * 7 }); if (e.hp <= 0) { s.score += e.kind === 'boss' ? 150 : 20; s.kills = (s.kills || 0) + 1; s.pops.push({ x: e.x, y: e.y - 18, text: e.kind === 'boss' ? '+150 BOSS!' : '+20', life: 0.9 }); s.shake = 6; play('boom'); if (e.kind === 'boss') s.bossHp = 0; } else { s.pops.push({ x: e.x, y: e.y - 14, text: `BOSS HP ${e.hp}`, life: 0.6 }); play('pop'); } } else if (e.kind === 'star') { e.hp = 0; s.score += 25; s.stars = (s.stars || 0) + 1; s.pops.push({ x: e.x, y: e.y - 12, text: '+25 ⭐', life: 0.8 }); play('gold'); } else if (e.kind === 'heart') { e.hp = 0; s.hearts = Math.min(5, s.hearts + 1); s.score += 15; s.pops.push({ x: e.x, y: e.y - 12, text: '+1 ♥', life: 0.8 }); play('gold'); } } }); });
    s.ents.forEach((e: any) => { e.x -= e.vx * dt; if (e.kind === 'boss') e.y += Math.sin(s.t * 2) * 28 * dt; });
    // player vs ents - fair hitbox 26px
    s.ents.forEach((e: any) => { if (e.hp <= 0) return; const dx = Math.abs(e.x - 122), dy = Math.abs(e.y - s.y); const r = e.kind === 'boss' ? 52 : 27; if (dx < r && dy < 26) { if (e.kind === 'star') { e.hp = 0; s.score += 25; s.stars = (s.stars || 0) + 1; s.pops.push({ x: e.x, y: e.y - 12, text: '+25 ⭐', life: 0.8 }); play('gold'); } else if (e.kind === 'heart') { e.hp = 0; s.hearts = Math.min(5, s.hearts + 1); s.score += 15; play('gold'); } else { e.hp = 0; s.hearts -= 1; s.shake = 10; s.flash = 0.18; play('boom'); vibrateIt(vibrate, 40); for (let i = 0; i < 14; i++) s.parts.push({ x: 122, y: s.y, vx: (Math.random() - 0.5) * 300, vy: (Math.random() - 0.5) * 300, life: 0.6, color: '#E63B2E', size: 6 }); } } });
    s.ents = s.ents.filter((e: any) => e.x > -80 && e.hp > 0);
    // particles
    s.parts.forEach((p: any) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; p.life -= dt; }); s.parts = s.parts.filter((p: any) => p.life > 0);
    s.pops.forEach((p: any) => { p.y -= 42 * dt; p.life -= dt; }); s.pops = s.pops.filter((p: any) => p.life > 0);
    if (s.shake > 0) s.shake -= 28 * dt; if (s.shake < 0) s.shake = 0;
    // DRAW
    ctx.save(); if (s.shake > 0) ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
    const grd = ctx.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#7ED0FF'); grd.addColorStop(0.6, '#C9ECFF'); grd.addColorStop(1, '#E8F9FF'); ctx.fillStyle = grd; ctx.fillRect(-20, -20, W + 40, H + 40);
    // parallax hills + clouds
    s.cloudX = (s.cloudX || 0) + baseV * dt * 0.22; s.hillX = (s.hillX || 0) + baseV * dt * 0.45;
    ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 4; i++) { const cx = ((i * 260 - s.cloudX) % (W + 200) + W + 200) % (W + 200) - 100; ctx.font = 'bold 34px sans-serif'; ctx.fillText('☁️', cx, 52 + (i % 2) * 58); }
    ctx.fillStyle = '#8FD694'; for (let i = 0; i < 6; i++) { const hx = ((i * 210 - s.hillX) % (W + 200) + W + 200) % (W + 200) - 100; ctx.beginPath(); ctx.moveTo(hx, H); ctx.lineTo(hx + 90, H - 72); ctx.lineTo(hx + 180, H); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#3ECF6A'; ctx.fillRect(-20, H - 18, W + 40, 18);
    // entities with flap/wobble
    s.ents.forEach((e: any) => { const wob = Math.sin(s.t * 6 + e.x * 0.02) * 4; ctx.save(); ctx.translate(e.x, e.y + wob); if (e.kind === 'boss') { ctx.font = '72px sans-serif'; ctx.fillText(e.mk, -36, 26); ctx.fillStyle = '#000'; ctx.fillRect(-36, -52, 72, 10); ctx.fillStyle = '#E63B2E'; ctx.fillRect(-36, -52, 72 * Math.max(0, e.hp / 6), 10); ctx.font = 'bold 11px sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText('BOSS 🐲', -22, -58); } else { ctx.font = e.kind === 'star' || e.kind === 'heart' ? '34px sans-serif' : '34px sans-serif'; ctx.fillText(e.mk, -17, 12); if (e.kind === 'trap') { ctx.font = 'bold 11px sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText('BẪY', -13, 30); ctx.strokeStyle = '#E63B2E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke(); } if (e.kind === 'star') { ctx.font = 'bold 10px sans-serif'; ctx.fillStyle = '#000'; ctx.fillText('+25', -10, 28); } } ctx.restore(); });
    // bullets with trail
    s.bullets.forEach((b: any) => { ctx.fillStyle = 'rgba(255,201,60,.35)'; ctx.fillRect(b.x - 22, b.y - 3, 22, 6); ctx.fillStyle = '#FFC93C'; ctx.fillRect(b.x, b.y - 4, 20, 8); ctx.fillStyle = '#000'; ctx.fillRect(b.x + 15, b.y - 2, 5, 4); ctx.fillStyle = '#fff'; ctx.fillRect(b.x + 2, b.y - 2, 5, 4); });
    // player - engine particles + hero
    for (let i = 0; i < 2; i++) s.parts.push({ x: 88, y: s.y + (Math.random() - 0.5) * 14, vx: -180 - Math.random() * 80, vy: (Math.random() - 0.5) * 60, life: 0.32, color: '#FFC93C', size: 4 + Math.random() * 4 });
    s.parts.forEach((p: any) => { ctx.fillStyle = p.color; ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size); });
    ctx.save(); ctx.translate(122, s.y); ctx.rotate(Math.max(-0.22, Math.min(0.28, s.vy / 900))); const flapScale = 1 + Math.sin(s.flap) * 0.08; ctx.scale(1, flapScale); ctx.font = '46px sans-serif'; ctx.fillText('🦸', -23, 18); ctx.restore();
    // pops
    s.pops.forEach((p: any) => { ctx.font = 'bold 18px sans-serif'; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4; ctx.strokeText(p.text, p.x - 22, p.y); ctx.fillText(p.text, p.x - 22, p.y); });
    // lightning bolt
    if (s.bolt) { ctx.strokeStyle = '#FFF200'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(s.bolt.x, 0); ctx.lineTo(s.bolt.x + 18, 90); ctx.lineTo(s.bolt.x - 10, 92); ctx.lineTo(s.bolt.x + 22, 190); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-20, -20, W + 40, H + 40); }
    if (s.flash > 0) { ctx.fillStyle = `rgba(230,59,46,${Math.max(0, s.flash)})`; ctx.fillRect(-20, -20, W + 40, H + 40); }
    ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.62)'; ctx.fillRect(10, 10, 300, 30); ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.fillText(`ĐIỂM ${s.score}  ♥ ${s.hearts}  ⭐ ${s.stars || 0}  • ${Math.floor(s.dist)}m`, 16, 30);
    setHud({ score: s.score, dist: Math.floor(s.dist), hearts: s.hearts, kills: s.kills || 0, stars: s.stars || 0 });
    if (s.hearts <= 0) { setPhase('over'); setBest(b => { const nb = Math.max(b, s.score); localStorage.setItem('psg_fly_best', String(nb)); return nb; }); return; }
    raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf); }, [phase]);
  const holdStart = () => { holdingRef.current = true; if (oneHandRef.current) shoot(); }; const holdEnd = () => { holdingRef.current = false; };
  return <div>
    <ShortHint text={t(lang, 'hintFly')} />
    <div className="mt-2 flex flex-wrap gap-2">
      <button onClick={() => { setRelax(v => !v); }} className={`pixel-btn px-3 py-2 text-xs font-black ${relax ? 'bg-[#3ECF6A] text-black' : 'bg-white text-black'}`}>{relax ? t(lang, 'relaxOn') : t(lang, 'relaxOff')}</button>
      <button onClick={() => setOneHand(v => !v)} className={`pixel-btn px-3 py-2 text-xs font-black ${oneHand ? 'bg-[#8B5CF6] text-white' : 'bg-white text-black'}`}>{oneHand ? t(lang, 'oneHandOn') : '1 TAY: BẬT 1 TAY'}</button>
      <button onClick={() => setStormOn(v => !v)} className="pixel-btn bg-white px-3 py-2 text-xs font-black text-black">{stormOn ? t(lang, 'stormOn') : t(lang, 'stormOff')}</button>
      <button onClick={() => setAutoShoot(v => !v)} className="pixel-btn bg-white px-3 py-2 text-xs font-black text-black">{autoShoot ? t(lang, 'autoShoot') : t(lang, 'autoShootOff')}</button>
      {phase === 'playing' ? <button onClick={() => setPhase('paused')} className="pixel-btn bg-[#FFC93C] px-3 py-2 text-xs font-black text-black">{t(lang, 'pause')}</button> : null}
    </div>
    <p className="mt-2 text-sm font-bold text-white">⚡ Có sấm sét + Boss Rồng 🐲 (khi tắt Thư Giãn) • Đạn có vệt lửa • Nổ văng mảnh pixel • Bay êm, không chóng mặt. Thư Giãn BẬT = không boss, không sấm, không bẫy.</p>
    <div className="relative mt-3 border-4 border-black bg-[#7ED0FF]">
      <canvas ref={canvasRef} width={840} height={420} className="block w-full" style={{ aspectRatio: '2 / 1' }} />
      {phase === 'idle' && <div className="absolute inset-0 flex items-center justify-center bg-black/30 p-4"><div className="pop-in w-full max-w-[480px] border-4 border-black bg-[#FFFEF2] p-5 text-center text-black"><div className="text-[56px]">🦸</div><h3 className="font-pixel mt-2 text-[12px]">{t(lang, 'g3Title')}</h3><p className="mt-2 text-sm font-bold">Siêu nhân bay, bắn laser hạ quái và né bẫy. Nhặt sao +25, tim +1 tim. Đụng bẫy chỉ mất 1 tim. Boss Rồng 6 HP = +150!</p><button onClick={start} className="pixel-btn mt-4 w-full bg-[#3ECF6A] py-4 font-pixel text-[11px] text-black">▶ {t(lang, 'startFly')}</button></div></div>}
      {phase === 'paused' && <div className="absolute inset-0 flex items-center justify-center bg-black/50"><div className="pop-in border-4 border-black bg-white p-5 text-center text-black"><p className="font-pixel text-[12px]">Tạm dừng</p><button onClick={() => setPhase('playing')} className="pixel-btn mt-3 w-full bg-[#3ECF6A] py-3 font-black">{t(lang, 'resume')}</button></div></div>}
      {phase === 'over' && <div className="absolute inset-0 flex items-center justify-center bg-black/40"><div className="pop-in border-4 border-black bg-white p-5 text-center text-black"><div className="text-[44px]">❤️</div><p className="font-pixel mt-2 text-[12px]">{t(lang, 'gameOver')}</p><p className="mt-2 font-bold">{t(lang, 'gameOverDesc')} Điểm: {hud.score}</p><button onClick={start} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black">{t(lang, 'replay')}</button></div></div>}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      <button onPointerDown={holdStart} onPointerUp={holdEnd} onPointerLeave={holdEnd} className="pixel-btn min-h-[84px] flex-1 bg-[#2E6BFF] px-4 py-4 font-pixel text-[12px] text-white">⬆️ {oneHand ? t(lang, 'flyShoot') : 'GIỮ ĐỂ BAY'}</button>
      <button onClick={shoot} className="pixel-btn min-h-[84px] flex-1 bg-[#E63B2E] px-4 py-4 font-pixel text-[12px] text-white">💥 {t(lang, 'shoot')}</button>
    </div>
    <p className="mt-2 text-sm font-bold text-white">Điểm: {hud.score} • {t(lang, 'best')}: {best} • {t(lang, 'distance')}: {hud.dist}m • Hạ quái: {hud.kills} • Tim: ♥ {hud.hearts} + số, không chỉ màu • Sao: +25 có chữ</p>
  </div>;
}

// ---------- APP ----------
export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [lang, setLang] = useState<Lang>('vi');
  const [sound, setSound] = useState(true);
  const [volume, setVolume] = useState(50);
  const [vibrate, setVibrate] = useState(true);
  const play = useSound(sound, volume);
  const [showBreak, setShowBreak] = useState(false);
  const [breakKey, setBreakKey] = useState(0);
  useEffect(() => { const id = window.setTimeout(() => setShowBreak(true), 180000); return () => window.clearTimeout(id); }, [breakKey]);
  const [roomBest, setRoomBest] = useState(() => Number(localStorage.getItem('psg_room_best') || 0));
  const [hateBest, setHateBest] = useState(() => Number(localStorage.getItem('psg_hate_best') || 0));
  const [flyBest, setFlyBest] = useState(() => Number(localStorage.getItem('psg_fly_best') || 0));
  useEffect(() => { setRoomBest(Number(localStorage.getItem('psg_room_best') || 0)); setHateBest(Number(localStorage.getItem('psg_hate_best') || 0)); setFlyBest(Number(localStorage.getItem('psg_fly_best') || 0)); }, [screen]);
  return <div className="pixel-dots min-h-[100dvh] overflow-x-clip text-white">
    <header className="sticky top-0 z-40 border-b-4 border-black bg-[#12101F]/90 backdrop-blur">
      <div className="mx-auto flex w-[94vw] max-w-[100vw] flex-wrap items-center justify-between gap-2 px-3 py-3 sm:px-5 min-[1600px]:w-[80vw] min-[1600px]:max-w-[3000px]">
        <button onClick={() => setScreen('home')} className="flex items-center gap-2 text-left"><span className="flex h-10 w-10 items-center justify-center bg-[#FFC93C] text-[22px]">🔨</span><span><span className="font-pixel block text-[10px] text-[#FFC93C] sm:text-xs">{t(lang, 'app')}</span><span className="text-xs font-bold text-[#c9b8ff]">{t(lang, 'sub')}</span></span></button>
        <div className="flex flex-wrap items-center gap-2">
          <select value={lang} onChange={e => setLang(e.target.value as Lang)} className="pixel-btn bg-white px-2 py-2 text-sm font-black text-black">{LANGS.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}</select>
          <button onClick={() => setSound(v => !v)} className="pixel-btn flex items-center gap-2 bg-white px-3 py-2 text-sm font-black text-black">{sound ? '🔊 Bật' : '🔇 Tắt'}</button>
          <label className="flex items-center gap-2 bg-white/10 px-3 py-2 text-sm font-black">{t(lang, 'volume')}: {volume}%<input type="range" min={0} max={100} step={25} value={volume} onChange={e => setVolume(Number(e.target.value))} className="w-[90px] accent-[#FFC93C]" /></label>
          <button onClick={() => setVibrate(v => !v)} className="pixel-btn bg-white px-3 py-2 text-sm font-black text-black">{vibrate ? '📳 Rung: Bật' : '📳 Rung: Tắt'}</button>
        </div>
      </div>
    </header>
    {screen === 'home' && <main className="mx-auto w-[94vw] max-w-[100vw] px-3 pb-10 sm:px-5 min-[1600px]:w-[80vw] min-[1600px]:max-w-[3000px]">
      <section className="py-8 text-center sm:py-12">
        <div className="hero-badge">✨ KHÔNG CẦN ĐĂNG NHẬP • CHƠI NGAY • CÓ ACTION</div>
        <h1 className="hero-title mt-6">{t(lang, 'hero1')}<br /><span className="text-[#FFC93C]">{t(lang, 'hero2')}</span><br /><span className="text-[#3ECF6A]">{t(lang, 'hero3')}</span></h1>
        <p className="mx-auto mt-5 max-w-[680px] text-base font-bold leading-relaxed text-[#d9cfff] sm:text-lg">{t(lang, 'heroDesc')}</p>
        <p className="mx-auto mt-3 max-w-[680px] text-sm font-black text-[#FFC93C]">🔨 Búa bổ xuống • 💥 Nổ văng 18 mảnh pixel • 📳 Rung màn hình • ⚡ Sấm sét • 🐲 Boss Rồng — đập là đã tay, không còn tĩnh như trước.</p>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <article className="game-card pop-in"><div className="game-card-head" style={{ background: "#E63B2E" }}><span className="game-card-icon floaty">🔨</span></div><div className="game-card-body"><h2 className="font-pixel text-[13px] text-white">01 • {t(lang, 'g1Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">{t(lang, 'g1Desc')}</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {roomBest} • {t(lang, 'g1Tag')}</p><button onClick={() => setScreen('room')} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
        <article className="game-card pop-in"><div className="game-card-head" style={{ background: "#FFC93C" }}><span className="game-card-icon floaty">😤</span></div><div className="game-card-body"><h2 className="font-pixel text-[13px] text-white">02 • {t(lang, 'g2Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">{t(lang, 'g2Desc')}</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {hateBest} • {t(lang, 'g2Tag')}</p><button onClick={() => setScreen('hate')} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
        <article className="game-card pop-in"><div className="game-card-head" style={{ background: "#3ECF6A" }}><span className="game-card-icon floaty">🦸</span></div><div className="game-card-body"><h2 className="font-pixel text-[13px] text-white">03 • {t(lang, 'g3Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">{t(lang, 'g3Desc')}</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {flyBest} • {t(lang, 'g3Tag')}</p><button onClick={() => setScreen('fly')} className="pixel-btn mt-3 w-full bg-[#3ECF6A] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
      </section>
      <section className="mt-6 border-4 border-black bg-[#FFFEF2] p-4 text-black"><h2 className="font-pixel text-[12px]">GÓP Ý CHO GAME — GIÚP MÌNH LÀM TỐT HƠN</h2><p className="mt-2 text-sm font-bold">Chơi xong, bạn điền giúp mình form 1 phút nhé.</p><a href="https://docs.google.com/forms/d/1LRNmEzBSeyeOijxde0D3FwK7USGJllgzHwikpOr-Vek/viewform" target="_blank" rel="noreferrer" className="pixel-btn mt-3 inline-block bg-[#FFC93C] px-4 py-3 font-black">📝 {t(lang, 'feedback')} →</a></section>
      <section className="mt-6 grid gap-3 sm:grid-cols-3"><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">🔨 Đập đã tay</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Búa bổ, nứt dần, nổ văng mảnh, rung màn hình, + điểm bay lên.</p></div><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">⚡ Bay có action</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Đạn vệt lửa, quái nổ mảnh, sấm sét, Boss Rồng 6 HP.</p></div><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">Nhẹ nhàng thôi</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Không thua gắt, không chóng mặt, chơi theo nhịp của bạn.</p></div></section>
    </main>}
    {screen === 'room' && <GameShell title={t(lang, 'g1Title')} onHome={() => setScreen('home')}><SmashRoom play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {screen === 'hate' && <GameShell title={t(lang, 'g2Title')} onHome={() => setScreen('home')}><HateGame play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {screen === 'fly' && <GameShell title={t(lang, 'g3Title')} onHome={() => setScreen('home')}><FlyGame play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {showBreak && <div className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 border-4 border-black bg-[#FFF6D6] px-4 py-3 text-center text-black shadow-[0_8px_0_#000]"><p className="font-black">💧 {t(lang, 'breakMsg')}</p><div className="mt-2 flex justify-center gap-2"><button onClick={() => { setShowBreak(false); setBreakKey(k => k + 1); }} className="pixel-btn bg-[#3ECF6A] px-4 py-2 font-black">{t(lang, 'keepPlaying')}</button><button onClick={() => { setShowBreak(false); setBreakKey(k => k + 1); }} className="pixel-btn bg-white px-4 py-2 font-black">{t(lang, 'takeBreak')}</button></div></div>}
    <footer className="border-t-4 border-black px-4 py-6 text-center"><p className="font-pixel text-[10px] text-[#c9b8ff]">CHƠI ĐỂ VUI, KHÔNG ĐỂ THẮNG</p><p className="mt-2 text-sm font-bold text-[#8f7fd8]">Mệt thì nghỉ một chút, uống nước, rồi chơi tiếp nếu muốn.</p></footer>
  </div>;
}
