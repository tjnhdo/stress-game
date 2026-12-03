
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

// ---------- GAME 1: SMASH ROOM ----------
type RoomItem = { id: string; emoji: string; name: string; hp: number; hits: number };
const ROOM_DEFS = (): RoomItem[] => [
  { id: 'tv', emoji: '📺', name: 'TV', hp: 3, hits: 0 },
  { id: 'sofa', emoji: '🛋️', name: 'Sofa', hp: 4, hits: 0 },
  { id: 'vase', emoji: '🏺', name: 'Bình', hp: 2, hits: 0 },
  { id: 'laptop', emoji: '💻', name: 'Laptop', hp: 3, hits: 0 },
  { id: 'lamp', emoji: '💡', name: 'Đèn', hp: 2, hits: 0 },
  { id: 'plant', emoji: '🪴', name: 'Chậu cây', hp: 2, hits: 0 },
  { id: 'clock', emoji: '⏰', name: 'Đồng hồ', hp: 2, hits: 0 },
  { id: 'mug', emoji: '☕', name: 'Cốc', hp: 1, hits: 0 },
  { id: 'chair', emoji: '🪑', name: 'Ghế', hp: 3, hits: 0 },
];
function SmashRoom({ play, lang, vibrate }: { play: (k: string) => void; lang: Lang; vibrate: boolean }) {
  const [freeMode, setFreeMode] = useState(false);
  const [items, setItems] = useState<RoomItem[]>(() => ROOM_DEFS());
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [showResume, setShowResume] = useState(false);
  const [best, setBest] = useState(() => Number(localStorage.getItem('psg_room_best') || 0));
  useEffect(() => {
    try { const raw = localStorage.getItem('psg_room_inprogress'); if (raw) { const d = JSON.parse(raw); if (d && Array.isArray(d.items) && d.items.length) setShowResume(true); } } catch {}
  }, []);
  const saveProgress = (its: RoomItem[], sc: number) => { try { localStorage.setItem('psg_room_inprogress', JSON.stringify({ items: its.map(i => ({ id: i.id, hits: i.hits })), score: sc })); } catch {} };
  const resume = () => {
    try { const d = JSON.parse(localStorage.getItem('psg_room_inprogress') || '{}'); const base = ROOM_DEFS(); const merged = base.map(b => { const f = (d.items || []).find((x: any) => x.id === b.id); return f ? { ...b, hits: f.hits } : b; }); setItems(merged); setScore(d.score || 0); } catch {}
    setShowResume(false);
  };
  const fresh = () => { setItems(ROOM_DEFS()); setScore(0); setCombo(0); setShowResume(false); try { localStorage.removeItem('psg_room_inprogress'); } catch {} };
  const hit = (id: string) => {
    const eff = (it: RoomItem) => freeMode ? 1 : it.hp;
    setItems(prev => {
      const next = prev.map(it => it.id === id ? { ...it, hits: Math.min(eff(it), it.hits + 1) } : it);
      const wasBroken = prev.find(x => x.id === id)!;
      const nowBroken = next.find(x => x.id === id)!;
      if (wasBroken.hits < eff(wasBroken) && nowBroken.hits >= eff(wasBroken)) { play('boom'); vibrateIt(vibrate, 30); } else { play('pop'); vibrateIt(vibrate, 12); }
      if (!freeMode) { const gained = 10 + Math.min(40, combo * 2); setScore(s => { const ns = s + gained; return ns; }); setCombo(c => c + 1); } 
      if (!freeMode) saveProgress(next, score);
      if (next.every(x => x.hits >= eff(x))) { if (!freeMode) { const total = score + 10; setBest(b => { const nb = Math.max(b, total); localStorage.setItem('psg_room_best', String(nb)); return nb; }); try { localStorage.removeItem('psg_room_inprogress'); } catch {} } }
      return next;
    });
  };
  const left = items.filter(i => i.hits < (freeMode ? 1 : i.hp)).length;
  const done = left === 0;
  return <div>
    <ShortHint text={t(lang, 'hintRoom')} />
    <div className="mt-2 flex flex-wrap gap-2">
      <button onClick={() => { setFreeMode(v => !v); setItems(ROOM_DEFS()); setScore(0); setCombo(0); }} className={`pixel-btn px-4 py-3 font-pixel text-[11px] ${freeMode ? 'bg-[#3ECF6A] text-black' : 'bg-[#FFC93C] text-black'}`}>{freeMode ? t(lang, 'freeOn') : t(lang, 'freeOff')}</button>
      <button onClick={fresh} className="pixel-btn bg-white px-4 py-3 font-pixel text-[11px] text-black">{t(lang, 'pointMode')}</button>
      <span className="bg-white/10 px-3 py-2 text-xs font-black text-white">♥ + số HP • Không chỉ màu</span>
    </div>
    {showResume && <div className="mt-2 border-4 border-black bg-[#FFF6D6] p-3 text-black"><p className="font-black">{t(lang, 'resumeQ')}</p><div className="mt-2 flex gap-2"><button onClick={resume} className="pixel-btn bg-[#3ECF6A] px-4 py-2 font-black">{t(lang, 'resumeYes')}</button><button onClick={fresh} className="pixel-btn bg-white px-4 py-2 font-black">{t(lang, 'resumeNo')}</button></div></div>}
    <div className="mt-3 flex flex-wrap gap-3"><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'score')}: <span className="score-vw text-[#FFC93C]">{freeMode ? '—' : score}</span></span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'combo')}: {combo}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'best')}: {best}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">Còn: {left} món</span></div>
    {done ? <div className="mt-4 border-4 border-black bg-[#FFFEF2] p-5 text-center text-black"><h3 className="font-pixel text-[13px]">{t(lang, 'cleared')}</h3><p className="mt-2 font-bold">{t(lang, 'clearedDesc')} {freeMode ? '' : `+ ${score} điểm`}</p><button onClick={fresh} className="pixel-btn mt-3 bg-[#FFC93C] px-5 py-3 font-black">{t(lang, 'replay')}</button></div> : null}
    <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-3">
      {items.map(it => { const hp = freeMode ? 1 : it.hp; const broken = it.hits >= hp; const crack = it.hits / hp; return <button key={it.id} onClick={() => hit(it.id)} className={`hit-72 pixel-box relative flex flex-col items-center justify-center gap-1 ${broken ? 'bg-black/30 opacity-40' : 'bg-[#F2D8A7]'}`}><span className="text-[44px] leading-none sm:text-[56px]">{broken ? '💥' : it.emoji}</span><span className="text-xs font-black text-black">{it.name}</span><span className="text-xs font-black text-black">♥ {Math.max(0, hp - it.hits)}/{hp} {crack >= 0.5 && !broken ? '• Nứt!' : ''}</span>{crack > 0 && !broken ? <span className="absolute inset-0 pointer-events-none text-[28px]">〰️</span> : null}</button>; })}
    </div>
    <p className="mt-3 text-sm font-bold text-[#c9b8ff]">Đồ lớn cần nhiều lần • Nứt dần rồi mới vỡ • Đập Tự Do: 1 chạm vỡ, không tính điểm.</p>
  </div>;
}

// ---------- GAME 2: WHACK ----------
type HateSpawn = { id: number; kind: 'hate' | 'bonus' | 'dont' | 'fake' | 'gold'; emoji: string; label: string };
function HateGame({ play, lang, vibrate }: { play: (k: string) => void; lang: Lang; vibrate: boolean }) {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [best, setBest] = useState(() => Number(localStorage.getItem('psg_hate_best') || 0));
  const [holes, setHoles] = useState<(HateSpawn | null)[]>(Array(9).fill(null));
  const [frenzy, setFrenzy] = useState(false);
  const [msg, setMsg] = useState('');
  const idRef = useRef(1);
  const streakRef = useRef(0);
  useEffect(() => {
    const speed = Math.max(500, 1100 - level * 70);
    const iv = window.setInterval(() => {
      setHoles(prev => {
        const next = [...prev];
        const emptyIdx = next.map((x, i) => x ? -1 : i).filter(i => i >= 0);
        if (!emptyIdx.length) return prev;
        const idx = emptyIdx[Math.floor(Math.random() * emptyIdx.length)];
        const r = Math.random();
        let s: HateSpawn;
        if (r < 0.58) { const hates = [{ e: '📄', l: 'Deadline' }, { e: '📧', l: 'Email' }, { e: '🧾', l: 'Hóa đơn' }, { e: '🔔', l: 'Thông báo' }, { e: '🚗', l: 'Kẹt xe' }]; const h = hates[Math.floor(Math.random() * hates.length)]; s = { id: idRef.current++, kind: 'hate', emoji: h.e, label: h.l }; }
        else if (r < 0.74) { const b = [{ e: '❤️', l: 'Tim' }, { e: '🧋', l: 'Trà sữa' }, { e: '👍', l: 'Like' }][Math.floor(Math.random() * 3)]; s = { id: idRef.current++, kind: 'bonus', emoji: b.e, label: b.l }; }
        else if (r < 0.84) { s = { id: idRef.current++, kind: 'gold', emoji: '⭐', label: 'Vàng hiếm' }; }
        else if (r < 0.92) { s = { id: idRef.current++, kind: 'fake', emoji: '💵', label: 'Tiền giả' }; }
        else { s = { id: idRef.current++, kind: 'dont', emoji: '💑', label: 'Người yêu' }; }
        next[idx] = s;
        return next;
      });
      setTimeout(() => { setHoles(prev => prev.map(x => x && Date.now() - x.id > 0 ? x : x)); }, 10);
    }, speed);
    return () => window.clearInterval(iv);
  }, [level]);
  useEffect(() => {
    const to = window.setTimeout(() => { setHoles(prev => prev.map(() => null)); }, 1400);
    return () => window.clearTimeout(to);
  }, [holes]);
  const whack = (i: number) => {
    const s = holes[i]; if (!s) { setMsg('Hụt rồi, không sao!'); return; }
    setHoles(prev => { const n = [...prev]; n[i] = null; return n; });
    if (s.kind === 'hate') { setScore(v => v + 10); streakRef.current += 1; setMsg('Đập trúng! +10'); play('pop'); vibrateIt(vibrate, 15); if (streakRef.current >= 3) { setFrenzy(true); setMsg('FRENZY! 🔥'); setTimeout(() => setFrenzy(false), 2500); } if ((score + 10) % 100 === 0) setLevel(l => l + 1); }
    else if (s.kind === 'bonus') { setScore(v => v + 15); setMsg('✅ + BONUS • Hồi stress'); play('gold'); }
    else if (s.kind === 'gold') { setScore(v => v + 25); setMsg('⭐ HIẾM +25!'); play('gold'); }
    else if (s.kind === 'fake') { setScore(v => Math.max(0, v - 20)); setMsg('⛔ Tiền GIẢ — đừng đập! -20'); play('boom'); }
    else { setScore(v => Math.max(0, v - 20)); setMsg('⛔ ĐỪNG ĐẬP người yêu! -20'); play('boom'); }
    setBest(b => { const nb = Math.max(b, score); localStorage.setItem('psg_hate_best', String(Math.max(b, score + 10))); return nb; });
  };
  return <div>
    <ShortHint text={t(lang, 'hintHate')} />
    <div className="mt-2 flex flex-wrap gap-2"><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'score')}: <span className="score-vw text-[#FFC93C]">{score}</span></span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'level')}: {level}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'best')}: {best}</span>{frenzy && <span className="bg-[#E63B2E] px-3 py-2 font-black">FRENZY 🔥</span>}</div>
    {msg && <p className="mt-2 font-black text-white">{msg}</p>}
    <div className="mt-3 grid grid-cols-3 gap-3">
      {holes.map((h, i) => <button key={i} onClick={() => whack(i)} className="hit-72 pixel-box relative flex h-[110px] flex-col items-center justify-center bg-[#2A214F] sm:h-[130px]"><span className="text-[10px] font-black text-white/50">LỖ {i + 1}</span>{h ? <span className="pop-in flex flex-col items-center"><span className="text-[48px] leading-none">{h.emoji}</span><span className="mt-1 text-xs font-black text-white">{h.label}</span>{h.kind === 'fake' ? <span className="mt-1 bg-[#9AA3B2] px-2 py-1 text-[11px] font-black text-black">❌ GIẢ • ĐỪNG ĐẬP</span> : null}{h.kind === 'dont' ? <span className="mt-1 bg-[#E63B2E] px-2 py-1 text-[11px] font-black text-white">⛔ ĐỪNG ĐẬP</span> : null}{h.kind === 'bonus' ? <span className="mt-1 bg-[#3ECF6A] px-2 py-1 text-[11px] font-black text-black">✅ + BONUS</span> : null}{h.kind === 'gold' ? <span className="mt-1 bg-[#FFC93C] px-2 py-1 text-[11px] font-black text-black">⭐ HIẾM +25</span> : null}{h.kind === 'fake' ? <span className="text-[28px]">✖️</span> : null}</span> : <span className="text-white/20 text-2xl">•</span>}</button>)}
    </div>
    <div className="mt-3 flex gap-3 text-sm font-bold"><span className="bg-[#9AA3B2] px-2 py-1 text-black">Tiền Giả: nền XÁM + X đỏ + chữ GIẢ</span><span className="bg-[#FFC93C] px-2 py-1 text-black">Tiền Thật không có trong game này</span></div>
    <p className="mt-2 text-sm font-bold text-[#c9b8ff]">Phân biệt bằng icon + chữ, không chỉ màu — hỗ trợ mù màu. Bonus có ✅, Đừng đập có ⛔, Hiếm có ⭐.</p>
  </div>;
}

// ---------- GAME 3: FLY / SHOOT (canvas 2D, calm) ----------
function FlyGame({ play, lang, vibrate }: { play: (k: string) => void; lang: Lang; vibrate: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'paused' | 'over'>('idle');
  const [relax, setRelax] = useState(true);
  const [oneHand, setOneHand] = useState(false);
  const [stormOn, setStormOn] = useState(true);
  const [autoShoot, setAutoShoot] = useState(true);
  const [hud, setHud] = useState({ score: 0, dist: 0, hearts: 3, kills: 0, stars: 0 });
  const [best, setBest] = useState(() => Number(localStorage.getItem('psg_fly_best') || 0));
  const stateRef = useRef<any>(null);
  const holdingRef = useRef(false);
  const phaseRef = useRef(phase); phaseRef.current = phase;
  const relaxRef = useRef(relax); relaxRef.current = relax;
  const oneHandRef = useRef(oneHand); oneHandRef.current = oneHand;
  const autoRef = useRef(autoShoot); autoRef.current = autoShoot;
  const stormRef = useRef(stormOn); stormRef.current = stormOn;

  const start = () => {
    const c = canvasRef.current; if (!c) return;
    stateRef.current = { y: 200, vy: 0, score: 0, dist: 0, hearts: 3, bullets: [], ents: [], parts: [], t: 0, shootCd: 0, trapCd: 0, stormT: 0 };
    setHud({ score: 0, dist: 0, hearts: 3, kills: 0, stars: 0 });
    setPhase('playing');
  };
  const shoot = () => {
    const s = stateRef.current; if (!s || phaseRef.current !== 'playing') return;
    s.bullets.push({ x: 160, y: s.y, vx: 520 });
    play('pop');
  };
  useEffect(() => {
    if (phase !== 'playing') return;
    let raf = 0; let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      const c = canvasRef.current; if (!c) { raf = requestAnimationFrame(loop); return; }
      const ctx = c.getContext('2d'); if (!ctx) return;
      const s = stateRef.current; if (!s) return;
      const W = c.width, H = c.height;
      // Speed scales with screen width: 840 -> 1x, up to 2.2x on very wide screens
      const containerW = c.clientWidth || 840;
      const speedFactor = Math.max(1, Math.min(2.2, containerW / 840));
      const baseSpeed = relaxRef.current ? 90 : 140;
      const pxSpeed = baseSpeed * speedFactor;
      s.t += dt; s.dist += pxSpeed * dt * 0.06;
      // One-hand: auto-fly gentle sine + auto-shoot
      if (oneHandRef.current) {
        const target = H / 2 + Math.sin(s.t * 1.2) * 60;
        s.vy += (target - s.y) * 3 * dt; s.y += s.vy * dt;
      } else {
        if (holdingRef.current) s.vy -= 620 * dt; else s.vy += 520 * dt;
        s.vy = Math.max(-260, Math.min(280, s.vy)); s.y += s.vy * dt;
      }
      s.y = Math.max(20, Math.min(H - 20, s.y));
      // Auto-shoot
      s.shootCd -= dt;
      if (autoRef.current && s.shootCd <= 0) { s.bullets.push({ x: 160, y: s.y, vx: 520 }); s.shootCd = 0.32; }
      // Spawn
      s.trapCd -= dt;
      if (s.trapCd <= 0) {
        s.trapCd = relaxRef.current ? 1.4 : 0.95;
        const r = Math.random();
        if (r < 0.42) s.ents.push({ kind: 'monster', x: W + 40, y: 40 + Math.random() * (H - 80), hp: 1, mk: Math.random() < 0.5 ? '🐦' : '🐉', wob: Math.random() * 10 });
        else if (r < 0.68) s.ents.push({ kind: 'star', x: W + 40, y: 40 + Math.random() * (H - 80), hp: 1, mk: '⭐' });
        else if (r < 0.82) s.ents.push({ kind: 'heart', x: W + 40, y: 40 + Math.random() * (H - 80), hp: 1, mk: '❤️' });
        else if (!relaxRef.current && r < 0.94) s.ents.push({ kind: 'trap', x: W + 40, y: 40 + Math.random() * (H - 80), hp: 99, mk: '🧱' });
        else s.ents.push({ kind: 'star', x: W + 40, y: 40 + Math.random() * (H - 80), hp: 1, mk: '⭐' });
      }
      // Bullets
      s.bullets.forEach((b: any) => { b.x += b.vx * dt; });
      s.bullets = s.bullets.filter((b: any) => b.x < W + 20);
      // Entities move
      s.ents.forEach((e: any) => { e.x -= pxSpeed * dt; if (e.kind === 'monster') e.y += Math.sin(s.t * 3 + e.wob) * 18 * dt; });
      // Bullet vs monster
      s.bullets.forEach((b: any) => { s.ents.forEach((e: any) => { if (e.kind === 'monster' && Math.abs(b.x - e.x) < 28 && Math.abs(b.y - e.y) < 28) { e.hp = 0; b.x = 9999; s.score += 15; s.kills = (s.kills || 0) + 1; play('boom'); } }); });
      // Hero vs ents
      s.ents.forEach((e: any) => {
        if (Math.abs(e.x - 120) < 30 && Math.abs(e.y - s.y) < 30) {
          if (e.kind === 'star') { e.hp = 0; s.score += 25; s.stars = (s.stars || 0) + 1; play('gold'); }
          else if (e.kind === 'heart') { e.hp = 0; s.hearts = Math.min(5, s.hearts + 1); s.score += 15; play('gold'); }
          else if (e.kind === 'monster') { e.hp = 0; s.hearts -= 1; play('boom'); vibrateIt(vibrate, 40); }
          else if (e.kind === 'trap') { e.hp = 0; s.hearts -= 1; play('boom'); vibrateIt(vibrate, 40); }
        }
      });
      s.ents = s.ents.filter((e: any) => e.x > -60 && e.hp > 0);
      // Draw
      ctx.clearRect(0, 0, W, H);
      const grd = ctx.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#7ED0FF'); grd.addColorStop(1, '#E8F9FF'); ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
      if (stormRef.current && !relaxRef.current && Math.random() < 0.008) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(0, 0, W, H); }
      ctx.fillStyle = '#fff'; ctx.font = 'bold 20px sans-serif'; ctx.fillText('☁️', 120, 70); ctx.fillText('☁️', 500, 50); ctx.fillText('☁️', 680, 110);
      s.ents.forEach((e: any) => { ctx.font = '32px sans-serif'; ctx.fillText(e.mk, e.x - 16, e.y + 12); if (e.kind === 'trap') { ctx.font = 'bold 11px sans-serif'; ctx.fillStyle = '#000'; ctx.fillText('BẪY', e.x - 12, e.y + 28); } });
      s.bullets.forEach((b: any) => { ctx.fillStyle = '#FFC93C'; ctx.fillRect(b.x, b.y - 3, 18, 6); ctx.fillStyle = '#000'; ctx.fillRect(b.x + 14, b.y - 2, 4, 4); });
      ctx.font = '44px sans-serif'; ctx.fillText('🦸', 100, s.y + 18);
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(10, 10, 260, 28); ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.fillText(`ĐIỂM ${s.score}  ♥ ${s.hearts}  ⭐ ${s.stars || 0}`, 16, 29);
      setHud({ score: s.score, dist: Math.floor(s.dist), hearts: s.hearts, kills: s.kills || 0, stars: s.stars || 0 });
      if (s.hearts <= 0) { setPhase('over'); setBest(b => { const nb = Math.max(b, s.score); localStorage.setItem('psg_fly_best', String(nb)); return nb; }); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const holdStart = () => { holdingRef.current = true; if (oneHandRef.current) shoot(); };
  const holdEnd = () => { holdingRef.current = false; };

  return <div>
    <ShortHint text={t(lang, 'hintFly')} />
    <div className="mt-2 flex flex-wrap gap-2">
      <button onClick={() => { const v = !relax; setRelax(v); }} className={`pixel-btn px-3 py-2 text-xs font-black ${relax ? 'bg-[#3ECF6A] text-black' : 'bg-white text-black'}`}>{relax ? t(lang, 'relaxOn') : t(lang, 'relaxOff')}</button>
      <button onClick={() => setOneHand(v => !v)} className={`pixel-btn px-3 py-2 text-xs font-black ${oneHand ? 'bg-[#8B5CF6] text-white' : 'bg-white text-black'}`}>{oneHand ? t(lang, 'oneHandOn') : '1 TAY: BẬT 1 TAY'}</button>
      <button onClick={() => setStormOn(v => !v)} className="pixel-btn bg-white px-3 py-2 text-xs font-black text-black">{stormOn ? t(lang, 'stormOn') : t(lang, 'stormOff')}</button>
      <button onClick={() => setAutoShoot(v => !v)} className="pixel-btn bg-white px-3 py-2 text-xs font-black text-black">{autoShoot ? t(lang, 'autoShoot') : t(lang, 'autoShootOff')}</button>
      {phase === 'playing' ? <button onClick={() => setPhase('paused')} className="pixel-btn bg-[#FFC93C] px-3 py-2 text-xs font-black text-black">{t(lang, 'pause')}</button> : null}
    </div>
    <p className="mt-2 text-sm font-bold text-white">Thư Giãn BẬT = không boss, không sấm, không bẫy — chỉ bay + nhặt sao/tim. 1 Tay = tự bay + tự bắn.</p>
    <div className="relative mt-3 border-4 border-black bg-[#7ED0FF]">
      <canvas ref={canvasRef} width={840} height={420} className="block w-full" style={{ aspectRatio: '2 / 1' }} />
      {phase === 'idle' && <div className="absolute inset-0 flex items-center justify-center bg-black/30 p-4"><div className="pop-in w-full max-w-[480px] border-4 border-black bg-[#FFFEF2] p-5 text-center text-black"><div className="text-[56px]">🦸</div><h3 className="font-pixel mt-2 text-[12px]">{t(lang, 'g3Title')}</h3><p className="mt-2 text-sm font-bold">Siêu nhân bay, bắn laser hạ quái và né bẫy. Nhặt sao +25, tim +1 tim. Đụng bẫy chỉ mất 1 tim.</p><button onClick={start} className="pixel-btn mt-4 w-full bg-[#3ECF6A] py-4 font-pixel text-[11px] text-black">▶ {t(lang, 'startFly')}</button></div></div>}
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
  useEffect(() => {
    const id = window.setTimeout(() => setShowBreak(true), 180000);
    return () => window.clearTimeout(id);
  }, [breakKey]);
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
        <div className="mx-auto inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-2 text-xs font-black tracking-wide text-[#d9cfff]">✨ KHÔNG CẦN ĐĂNG NHẬP • CHƠI NGAY</div>
        <h1 className="font-pixel mx-auto mt-6 max-w-[920px] text-[clamp(1.1rem,5vw,2.6rem)] leading-[1.5] text-white">{t(lang, 'hero1')}<br /><span className="text-[#FFC93C]">{t(lang, 'hero2')}</span><br /><span className="text-[#3ECF6A]">{t(lang, 'hero3')}</span></h1>
        <p className="mx-auto mt-5 max-w-[680px] text-base font-bold leading-relaxed text-[#d9cfff] sm:text-lg">{t(lang, 'heroDesc')}</p>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <article className="pop-in flex flex-col overflow-hidden border-4 border-black bg-[#20114e] shadow-[0_10px_0_#000]"><div className="flex h-[150px] items-center justify-center bg-[#E63B2E]"><span className="floaty border-4 border-black bg-white p-3 text-[64px]">🔨</span></div><div className="flex flex-1 flex-col p-5"><h2 className="font-pixel text-[13px] text-white">01 • {t(lang, 'g1Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">{t(lang, 'g1Desc')}</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {roomBest} • {t(lang, 'g1Tag')}</p><button onClick={() => setScreen('room')} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
        <article className="pop-in flex flex-col overflow-hidden border-4 border-black bg-[#20114e] shadow-[0_10px_0_#000]"><div className="flex h-[150px] items-center justify-center bg-[#FFC93C]"><span className="floaty border-4 border-black bg-white p-3 text-[64px]">😤</span></div><div className="flex flex-1 flex-col p-5"><h2 className="font-pixel text-[13px] text-white">02 • {t(lang, 'g2Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">{t(lang, 'g2Desc')}</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {hateBest} • {t(lang, 'g2Tag')}</p><button onClick={() => setScreen('hate')} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
        <article className="pop-in flex flex-col overflow-hidden border-4 border-black bg-[#20114e] shadow-[0_10px_0_#000]"><div className="flex h-[150px] items-center justify-center bg-[#3ECF6A]"><span className="floaty border-4 border-black bg-white p-3 text-[64px]">🦸</span></div><div className="flex flex-1 flex-col p-5"><h2 className="font-pixel text-[13px] text-white">03 • {t(lang, 'g3Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">{t(lang, 'g3Desc')}</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {flyBest} • {t(lang, 'g3Tag')}</p><button onClick={() => setScreen('fly')} className="pixel-btn mt-3 w-full bg-[#3ECF6A] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
      </section>
      <section className="mt-6 border-4 border-black bg-[#FFFEF2] p-4 text-black"><h2 className="font-pixel text-[12px]">GÓP Ý CHO GAME — GIÚP MÌNH LÀM TỐT HƠN</h2><p className="mt-2 text-sm font-bold">Chơi xong, bạn điền giúp mình form 1 phút nhé. Thay link dưới đây bằng link Google Form của bạn trong file README / FEEDBACK.</p><a href="https://docs.google.com/forms/d/1LRNmEzBSeyeOijxde0D3FwK7USGJllgzHwikpOr-Vek/viewform" target="_blank" rel="noreferrer" className="pixel-btn mt-3 inline-block bg-[#FFC93C] px-4 py-3 font-black">📝 {t(lang, 'feedback')} →</a></section>
      <section className="mt-6 grid gap-3 sm:grid-cols-3"><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">Chơi vô hạn</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Không thua, không áp lực. Dừng lúc nào cũng được.</p></div><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">Hiệu ứng đã tay</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Rung, văng mảnh pixel, combo liên tục.</p></div><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">Nhẹ nhàng thôi</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Game khó lên từ từ, chơi theo nhịp của bạn.</p></div></section>
    </main>}
    {screen === 'room' && <GameShell title={t(lang, 'g1Title')} onHome={() => setScreen('home')}><SmashRoom play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {screen === 'hate' && <GameShell title={t(lang, 'g2Title')} onHome={() => setScreen('home')}><HateGame play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {screen === 'fly' && <GameShell title={t(lang, 'g3Title')} onHome={() => setScreen('home')}><FlyGame play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {showBreak && <div className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 border-4 border-black bg-[#FFF6D6] px-4 py-3 text-center text-black shadow-[0_8px_0_#000]"><p className="font-black">💧 {t(lang, 'breakMsg')}</p><div className="mt-2 flex justify-center gap-2"><button onClick={() => { setShowBreak(false); setBreakKey(k => k + 1); }} className="pixel-btn bg-[#3ECF6A] px-4 py-2 font-black">{t(lang, 'keepPlaying')}</button><button onClick={() => { setShowBreak(false); setBreakKey(k => k + 1); }} className="pixel-btn bg-white px-4 py-2 font-black">{t(lang, 'takeBreak')}</button></div></div>}
    <footer className="border-t-4 border-black px-4 py-6 text-center"><p className="font-pixel text-[10px] text-[#c9b8ff]">CHƠI ĐỂ VUI, KHÔNG ĐỂ THẮNG</p><p className="mt-2 text-sm font-bold text-[#8f7fd8]">Mệt thì nghỉ một chút, uống nước, rồi chơi tiếp nếu muốn.</p></footer>
  </div>;
}
