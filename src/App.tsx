
import React, { useCallback, useEffect, useRef, useState } from 'react';

type Lang = 'vi' | 'en' | 'ja' | 'ko' | 'zh';
type Screen = 'home' | 'room' | 'hate' | 'fly';

const DICT: Record<Lang, Record<string, string>> = {
  vi: { app: 'PIXEL XẢ STRESS', sub: 'Chơi 3 phút, nhẹ đầu', home: 'Trang chủ', back: 'Về trang chủ', replay: 'Chơi lại', score: 'ĐIỂM', best: 'KỶ LỤC', hero1: 'PIXEL XẢ STRESS', hero2: 'CHƠI 3 PHÚT,', hero3: 'NHẸ ĐẦU', heroDesc: 'Hôm nay hơi căng? Chọn một game, đập / đập / bay cho đã. Không ai chấm điểm bạn ở đây đâu.', playNow: 'CHƠI NGAY', g1Title: 'ĐẬP PHÒNG', g1Desc: 'Đồ trong phòng đang chờ bạn. Đồ nứt dần rồi vỡ tan, mảnh pixel văng tung tóe.', g1Tag: 'Đập là nhẹ đầu', g2Title: 'ĐẬP THỨ ĐÁNG GHÉT', g2Desc: 'Deadline, email, hóa đơn, kẹt xe... thò lên là đập. Tim và trà sữa là bonus.', g2Tag: 'Xả hết bực bội', g3Title: 'SIÊU NHÂN BẮN QUÁI', g3Desc: 'Siêu Nhân bay, bắn quái, né cột, đánh Boss Rồng.', g3Tag: 'Bay êm, không chóng mặt', freeOn: 'ĐẬP TỰ DO: BẬT • 1 chạm vỡ, không tính điểm', freeOff: 'ĐẬP TỰ DO • Bấm để bật', pointMode: 'CHẾ ĐỘ ĐIỂM', resumeQ: 'Tiếp tục phòng đang dở?', resumeYes: 'Tiếp tục', resumeNo: 'Phòng mới', hintRoom: 'Bấm vào đồ để đập', hintHate: 'Thấy ghét là đập • Tim / trà sữa = bonus • Tiền giả / người yêu thì đừng đập', hintFly: 'Giữ để bay • Bấm để bắn', relaxOn: 'THƯ GIÃN: BẬT', relaxOff: 'THƯ GIÃN: TẮT', oneHandOn: '1 TAY: BẬT', oneHandOff: '1 TAY: BẬT 1 TAY', breakMsg: 'Nghỉ 1 chút, uống nước nhé?', keepPlaying: 'Chơi tiếp', takeBreak: 'Nghỉ 1 chút', volume: 'Âm lượng', feedback: 'Góp ý cho game', startFly: 'BẮT ĐẦU BAY', pause: 'Tạm dừng', resume: 'Tiếp tục', gameOver: 'HẾT TIM!', gameOverDesc: 'Nghỉ một chút rồi bay tiếp nhé.', combo: 'COMBO', cleared: 'ĐÃ XẢ XONG!', clearedDesc: 'Phòng sạch bong, đầu nhẹ tênh.', dont: 'ĐỪNG ĐẬP!', bonus: '+ BONUS', fake: 'GIẢ • ĐỪNG ĐẬP', rare: 'HIẾM', shield: 'KHIÊN', hearts: 'TIM', stars: 'SAO', shoot: 'BẮN', flyShoot: 'BAY + BẮN', stormOn: 'Sấm: Bật', stormOff: 'Sấm: Tắt', autoShoot: 'Tự bắn: Bật', autoShootOff: 'Tự bắn: Tắt', level: 'LEVEL', distance: 'KHOẢNG CÁCH' },
  en: { app: 'PIXEL STRESS RELIEF', sub: 'Play 3 min, feel lighter', home: 'Home', back: 'Back home', replay: 'Play again', score: 'SCORE', best: 'BEST', hero1: 'PIXEL STRESS RELIEF', hero2: 'PLAY 3 MIN,', hero3: 'FEEL LIGHTER', heroDesc: 'Stressed today? Pick a game, smash / whack / fly it out. No one grades you here.', playNow: 'PLAY NOW', g1Title: 'SMASH ROOM', g1Desc: 'Stuff in the room is waiting. It cracks, then bursts into pixel pieces.', g1Tag: 'Smash to feel light', g2Title: 'WHACK ANNOYING THINGS', g2Desc: 'Deadline, email, bills, traffic... pop up and whack. Hearts and boba are bonus.', g2Tag: 'Let it all out', g3Title: 'SUPERHERO SHOOT MONSTERS', g3Desc: 'Superman flies, shoots monsters, dodges pillars, fights Dragon Boss.', g3Tag: 'Smooth flight', freeOn: 'FREE SMASH: ON • 1 tap breaks, no score', freeOff: 'FREE SMASH • Tap to turn on', pointMode: 'SCORE MODE', resumeQ: 'Continue unfinished room?', resumeYes: 'Continue', resumeNo: 'New room', hintRoom: 'Tap items to smash', hintHate: 'Whack annoying things • Heart / boba = bonus • Fake money / partner = do not hit', hintFly: 'Hold to fly • Tap to shoot', relaxOn: 'RELAX: ON', relaxOff: 'RELAX: OFF', oneHandOn: '1 HAND: ON', oneHandOff: '1 HAND: ON', breakMsg: 'Take a break, drink some water?', keepPlaying: 'Keep playing', takeBreak: 'Take a break', volume: 'Volume', feedback: 'Give feedback', startFly: 'START FLYING', pause: 'Pause', resume: 'Resume', gameOver: 'OUT OF HEARTS!', gameOverDesc: 'Rest a bit, then fly again.', combo: 'COMBO', cleared: 'ALL CLEAR!', clearedDesc: 'Room is clean, head feels light.', dont: 'DO NOT HIT!', bonus: '+ BONUS', fake: 'FAKE • DO NOT HIT', rare: 'RARE', shield: 'SHIELD', hearts: 'HEARTS', stars: 'STARS', shoot: 'SHOOT', flyShoot: 'FLY + SHOOT', stormOn: 'Storm: On', stormOff: 'Storm: Off', autoShoot: 'Auto-shoot: On', autoShootOff: 'Auto-shoot: Off', level: 'LEVEL', distance: 'DISTANCE' },
  ja: { app: 'ピクセル ストレス解消', sub: '3分遊んで、頭すっきり', home: 'ホーム', back: 'ホームへ', replay: 'もう一度', score: 'スコア', best: 'ベスト', hero1: 'ピクセル ストレス解消', hero2: '3分遊んで、', hero3: '頭すっきり', heroDesc: '今日は疲れた？ゲームを選んで、叩いて・飛んで発散しよう。', playNow: '今すぐ遊ぶ', g1Title: '部屋を壊そう', g1Desc: '部屋の物が待っている。ひびが入って、パッと割れる。', g1Tag: '叩けばすっきり', g2Title: 'イライラを叩こう', g2Desc: '締切、メール、請求書、渋滞…出たら叩く。ハートとタピオカはボーナス。', g2Tag: '全部発散', g3Title: 'ヒーローでモンスター退治', g3Desc: 'スーパーマンが飛んで、怪物を撃って、柱をよけて、龍ボスと戦う。', g3Tag: 'ゆったり飛行', freeOn: 'フリー: ON • 1タップで壊れる', freeOff: 'フリー • タップでON', pointMode: 'スコアモード', resumeQ: '途中の部屋を続ける？', resumeYes: '続ける', resumeNo: '新しい部屋', hintRoom: '物をタップして壊そう', hintHate: 'イライラは叩く • ハート / タピオカ = ボーナス', hintFly: '長押しで上昇 • タップで撃つ', relaxOn: 'リラックス: ON', relaxOff: 'リラックス: OFF', oneHandOn: '片手: ON', oneHandOff: '片手: ON', breakMsg: '少し休んで、水を飲もう？', keepPlaying: '続ける', takeBreak: '休む', volume: '音量', feedback: 'フィードバック', startFly: '飛び立つ', pause: '一時停止', resume: '再開', gameOver: 'ハート切れ！', gameOverDesc: '少し休んで、また飛ぼう。', combo: 'コンボ', cleared: 'クリア！', clearedDesc: '部屋がきれいになった。', dont: '叩かないで！', bonus: '+ ボーナス', fake: '偽物 • 叩かない', rare: 'レア', shield: 'シールド', hearts: 'ハート', stars: 'スター', shoot: '撃つ', flyShoot: '飛ぶ + 撃つ', stormOn: '嵐: ON', stormOff: '嵐: OFF', autoShoot: '自動射撃: ON', autoShootOff: '自動射撃: OFF', level: 'レベル', distance: '距離' },
  ko: { app: '픽셀 스트레스 해소', sub: '3분 놀고 머리 가볍게', home: '홈', back: '홈으로', replay: '다시 하기', score: '점수', best: '최고', hero1: '픽셀 스트레스 해소', hero2: '3분 놀고,', hero3: '머리 가볍게', heroDesc: '오늘 좀 힘들었어? 게임 하나 골라서 때리고 날려버려.', playNow: '지금 놀기', g1Title: '방 부수기', g1Desc: '방 물건이 기다리고 있어. 금이 가다가 픽셀로 터져.', g1Tag: '부수면 가벼워', g2Title: '짜증나는 것 때리기', g2Desc: '마감, 메일, 청구서, 교통체증... 올라오면 때려. 하트와 버블티는 보너스.', g2Tag: '다 풀어버려', g3Title: '슈퍼히어로 괴물 사냥', g3Desc: '슈퍼맨이 날아 괴물을 쏘고, 기둥을 피하고, 드래곤 보스와 싸워.', g3Tag: '편안한 비행', freeOn: '프리: 켜짐 • 1번 터치로 파괴', freeOff: '프리 • 눌러서 켜기', pointMode: '점수 모드', resumeQ: '하던 방 이어할까?', resumeYes: '이어하기', resumeNo: '새 방', hintRoom: '물건을 눌러 부숴', hintHate: '짜증은 때려 • 하트 / 버블티 = 보너스', hintFly: '꾹 눌러 날기 • 눌러서 쏘기', relaxOn: '휴식: 켜짐', relaxOff: '휴식: 꺼짐', oneHandOn: '한 손: 켜짐', oneHandOff: '한 손: 켜짐', breakMsg: '잠깐 쉬고 물 마실까?', keepPlaying: '계속 하기', takeBreak: '쉬기', volume: '볼륨', feedback: '피드백', startFly: '날기 시작', pause: '일시정지', resume: '계속', gameOver: '하트 소진!', gameOverDesc: '잠깐 쉬고 다시 날아.', combo: '콤보', cleared: '클리어!', clearedDesc: '방이 깨끗해졌어.', dont: '때리지 마!', bonus: '+ 보너스', fake: '가짜 • 때리지 마', rare: '희귀', shield: '실드', hearts: '하트', stars: '별', shoot: '쏘기', flyShoot: '날기 + 쏘기', stormOn: '폭풍: 켜짐', stormOff: '폭풍: 꺼짐', autoShoot: '자동 발사: 켜짐', autoShootOff: '자동 발사: 꺼짐', level: '레벨', distance: '거리' },
  zh: { app: '像素解压', sub: '玩3分钟，头脑轻松', home: '首页', back: '回首页', replay: '再玩一次', score: '分数', best: '最高', hero1: '像素解压', hero2: '玩3分钟，', hero3: '头脑轻松', heroDesc: '今天有点累？选个游戏，砸 / 打 / 飞，发泄一下。', playNow: '马上玩', g1Title: '砸房间', g1Desc: '房间里的东西在等你。先裂开，再碎成像素。', g1Tag: '砸了就轻松', g2Title: '打讨厌的东西', g2Desc: '截止、邮件、账单、堵车…冒出来就打。爱心和奶茶是奖励。', g2Tag: '全部发泄', g3Title: '超人打怪', g3Desc: '超人飞行、射击怪物、躲柱子、打龙 Boss。', g3Tag: '平稳飞行', freeOn: '自由砸: 开 • 点1下就碎', freeOff: '自由砸 • 点一下开启', pointMode: '计分模式', resumeQ: '继续未完成的房间？', resumeYes: '继续', resumeNo: '新房间', hintRoom: '点物品来砸', hintHate: '讨厌就打 • 爱心 / 奶茶 = 奖励', hintFly: '按住飞 • 点一下射击', relaxOn: '放松: 开', relaxOff: '放松: 关', oneHandOn: '单手: 开', oneHandOff: '单手: 开', breakMsg: '休息一下，喝点水？', keepPlaying: '继续玩', takeBreak: '休息一下', volume: '音量', feedback: '反馈', startFly: '开始飞', pause: '暂停', resume: '继续', gameOver: '没心了！', gameOverDesc: '休息一下，再飞吧。', combo: '连击', cleared: '通关！', clearedDesc: '房间干净了，头也轻了。', dont: '别打！', bonus: '+ 奖励', fake: '假的 • 别打', rare: '稀有', shield: '护盾', hearts: '爱心', stars: '星星', shoot: '射击', flyShoot: '飞 + 射', stormOn: '雷暴: 开', stormOff: '雷暴: 关', autoShoot: '自动射击: 开', autoShootOff: '自动射击: 关', level: '等级', distance: '距离' },
};
const t = (lang: Lang, k: string) => DICT[lang][k] ?? DICT.vi[k] ?? k;
const LANGS: { id: Lang; label: string }[] = [{ id: 'vi', label: 'Tiếng Việt' }, { id: 'en', label: 'English' }, { id: 'ja', label: '日本語' }, { id: 'ko', label: '한국어' }, { id: 'zh', label: '中文' }];

function useSound(enabled: boolean, volume: number) {
  const ctx = useRef<AudioContext | null>(null);
  const play = useCallback((kind: string, boost?: number) => {
    if (!enabled) return;
    try {
      if (!ctx.current) ctx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const ac = ctx.current; if (ac.state === 'suspended') ac.resume();
      const master = ac.createGain(); master.gain.value = Math.max(0, Math.min(1, (volume / 100) * (boost ?? 1))); master.connect(ac.destination);
      const now = ac.currentTime;
      const tone = (f0: number, f1: number, dur: number, type: OscillatorType, delay: number, vol: number) => { const o = ac.createOscillator(); const g = ac.createGain(); o.connect(g); g.connect(master); o.type = type; o.frequency.setValueAtTime(f0, now + delay); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), now + delay + dur); g.gain.setValueAtTime(vol, now + delay); g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur); o.start(now + delay); o.stop(now + delay + dur + 0.02); };
      if (kind === 'scream-ghost') { tone(900, 200, 0.35, 'sine', 0, 0.22); return; }
      if (kind === 'scream-cat') { tone(1200, 1200, 0.09, 'square', 0, 0.18); tone(1200, 900, 0.09, 'square', 0.12, 0.18); return; }
      if (kind === 'scream-dog') { tone(300, 300, 0.12, 'square', 0, 0.2); tone(300, 220, 0.12, 'square', 0.15, 0.2); return; }
      if (kind === 'scream-bat') { tone(1800, 2600, 0.16, 'sine', 0, 0.16); return; }
      if (kind === 'scream-demon') { tone(150, 80, 0.4, 'sawtooth', 0, 0.22); tone(150, 80, 0.4, 'sawtooth', 0.05, 0.14); return; }
      const o = ac.createOscillator(); const g = ac.createGain(); o.connect(g); g.connect(master);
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

// ---------- GAME 1: SMASH ROOM - FIRST PERSON, LUON NGAU NHIEN, AUTO NEXT LEVEL ----------
type RoomKey = 'living' | 'kitchen' | 'bathroom' | 'bedroom';
type RoomItemDef = { id: string; emoji: string; name: string; hp: number; zone: 'wall' | 'floor' };
type RoomDef = { label: string; emoji: string; wall: string; floor: string; items: RoomItemDef[] };
const ROOMS: Record<RoomKey, RoomDef> = {
  living: { label: 'Phòng khách', emoji: '🛋️', wall: '#F2C98A', floor: '#8A5A2B', items: [
    { id: 'tv', emoji: '📺', name: 'TV', hp: 3, zone: 'wall' }, { id: 'painting', emoji: '🖼️', name: 'Tranh', hp: 2, zone: 'wall' },
    { id: 'clock', emoji: '⏰', name: 'Đồng hồ', hp: 2, zone: 'wall' }, { id: 'sofa', emoji: '🛋️', name: 'Sofa', hp: 4, zone: 'floor' },
    { id: 'table', emoji: '☕', name: 'Bàn trà', hp: 2, zone: 'floor' }, { id: 'plant', emoji: '🪴', name: 'Chậu cây', hp: 2, zone: 'floor' },
    { id: 'speaker', emoji: '🔊', name: 'Loa', hp: 2, zone: 'floor' }, { id: 'lamp2', emoji: '💡', name: 'Đèn', hp: 2, zone: 'wall' },
    { id: 'vase', emoji: '🏺', name: 'Bình hoa', hp: 2, zone: 'floor' }, { id: 'remote', emoji: '📱', name: 'Điện thoại', hp: 2, zone: 'floor' } ]},
  kitchen: { label: 'Bếp', emoji: '🍳', wall: '#FFE9B8', floor: '#B08954', items: [
    { id: 'shelf', emoji: '🍽️', name: 'Kệ chén', hp: 2, zone: 'wall' }, { id: 'kclock', emoji: '⏰', name: 'Đồng hồ', hp: 2, zone: 'wall' },
    { id: 'kpaint', emoji: '🖼️', name: 'Tranh bếp', hp: 2, zone: 'wall' }, { id: 'pot', emoji: '🍲', name: 'Nồi', hp: 3, zone: 'floor' },
    { id: 'fridge', emoji: '🧊', name: 'Tủ lạnh', hp: 4, zone: 'floor' }, { id: 'stove', emoji: '🍳', name: 'Bếp', hp: 3, zone: 'floor' },
    { id: 'kettle', emoji: '🫖', name: 'Ấm nước', hp: 2, zone: 'floor' }, { id: 'knife', emoji: '🔪', name: 'Dao', hp: 2, zone: 'wall' },
    { id: 'cup', emoji: '☕', name: 'Cốc', hp: 2, zone: 'floor' }, { id: 'pan', emoji: '🍳', name: 'Chảo', hp: 3, zone: 'wall' } ]},
  bathroom: { label: 'Phòng tắm', emoji: '🛁', wall: '#BFE8F5', floor: '#7FB3C8', items: [
    { id: 'mirror', emoji: '🪞', name: 'Gương', hp: 3, zone: 'wall' }, { id: 'towel', emoji: '🧴', name: 'Kệ đồ', hp: 2, zone: 'wall' },
    { id: 'bpaint', emoji: '🖼️', name: 'Tranh', hp: 2, zone: 'wall' }, { id: 'toilet', emoji: '🚽', name: 'Bồn cầu', hp: 3, zone: 'floor' },
    { id: 'tub', emoji: '🛁', name: 'Bồn tắm', hp: 4, zone: 'floor' }, { id: 'sink', emoji: '🚰', name: 'Bồn rửa', hp: 2, zone: 'floor' },
    { id: 'shampoo', emoji: '🧴', name: 'Dầu gội', hp: 2, zone: 'floor' }, { id: 'brush', emoji: '🪥', name: 'Bàn chải', hp: 2, zone: 'wall' },
    { id: 'towel2', emoji: '🧺', name: 'Khăn', hp: 2, zone: 'wall' }, { id: 'bucket', emoji: '🪣', name: 'Xô', hp: 2, zone: 'floor' } ]},
  bedroom: { label: 'Phòng ngủ', emoji: '🛏️', wall: '#D9C6FF', floor: '#6B4F8A', items: [
    { id: 'bpaint', emoji: '🖼️', name: 'Tranh', hp: 2, zone: 'wall' }, { id: 'bedclock', emoji: '⏰', name: 'Đồng hồ', hp: 2, zone: 'wall' },
    { id: 'lamp', emoji: '💡', name: 'Đèn ngủ', hp: 2, zone: 'wall' }, { id: 'bed', emoji: '🛏️', name: 'Giường', hp: 4, zone: 'floor' },
    { id: 'wardrobe', emoji: '🗄️', name: 'Tủ quần áo', hp: 3, zone: 'floor' }, { id: 'desk', emoji: '🪑', name: 'Bàn học', hp: 2, zone: 'floor' },
    { id: 'pillow', emoji: '🛏️', name: 'Gối', hp: 2, zone: 'floor' }, { id: 'book', emoji: '📚', name: 'Sách', hp: 2, zone: 'floor' },
    { id: 'pc', emoji: '💻', name: 'Laptop', hp: 3, zone: 'floor' }, { id: 'guitar', emoji: '🎸', name: 'Guitar', hp: 3, zone: 'wall' } ]},
};
const ROOM_ORDER: RoomKey[] = ['living', 'kitchen', 'bathroom', 'bedroom'];
type RoomItem = { uid: string; id: string; emoji: string; name: string; hp: number; hits: number; color: string; zone: 'wall' | 'floor'; left: number; top: number; scale: number };
type Critter = { uid: string; emoji: string; name: string; shout: string; scream: string; hp: number; hits: number; left: number; top: number };
type Particle = { id: number; x: number; y: number; dx: number; dy: number; color: string; size: number; rot: number };
type Floater = { id: number; x: number; y: number; text: string; color: string };
const ROOM_COLORS = ['#2E6BFF', '#E63B2E', '#8B5CF6', '#3ECF6A', '#FFC93C', '#FF9F1C'];
const CRITTER_POOL: Omit<Critter, 'uid' | 'hp' | 'hits' | 'left' | 'top'>[] = [
  { emoji: '👻', name: 'Ma', shout: 'AAAAA!', scream: 'scream-ghost' },
  { emoji: '👹', name: 'Quỷ', shout: 'GRRR!', scream: 'scream-demon' },
  { emoji: '🐱', name: 'Mèo', shout: 'MEOW!', scream: 'scream-cat' },
  { emoji: '🐶', name: 'Chó', shout: 'GÂU!', scream: 'scream-dog' },
  { emoji: '🦇', name: 'Dơi', shout: 'CHÍT!', scream: 'scream-bat' },
  { emoji: '🐭', name: 'Chuột', shout: 'CHÍT CHÍT!', scream: 'scream-bat' },
];
const buildRoom = (key: RoomKey, level: number): { items: RoomItem[]; critters: Critter[] } => {
  const hpBonus = Math.floor(level * 0.7);
  const pool = [...ROOMS[key].items].sort(() => Math.random() - 0.5).slice(0, 8);
  const items: RoomItem[] = pool.map((d, i) => {
    const isFloor = d.zone === 'floor';
    const left = 4 + Math.random() * 84;
    const top = isFloor ? 58 + Math.random() * 30 : 6 + Math.random() * 32;
    const scale = isFloor ? 1 + (top - 58) / 55 : 0.75 + top / 90;
    return { ...d, uid: `${key}-${d.id}-${i}-${Math.random().toString(36).slice(2, 7)}`, hp: d.hp + hpBonus, hits: 0, color: ROOM_COLORS[i % ROOM_COLORS.length], left, top, scale };
  });
  let critters: Critter[] = [];
  if (level >= 2) {
    const n = 2 + Math.floor(Math.random() * 2);
    const picks = [...CRITTER_POOL].sort(() => Math.random() - 0.5).slice(0, n);
    critters = picks.map((c, i) => ({ ...c, uid: `crit-${i}-${Math.random().toString(36).slice(2, 7)}`, hp: 2 + Math.floor(Math.random() * 2), hits: 0, left: 8 + Math.random() * 76, top: 12 + Math.random() * 55 }));
  }
  return { items, critters };
};
function SmashRoom({ play, lang, vibrate }: { play: (k: string, boost?: number) => void; lang: Lang; vibrate: boolean }) {
  const [room, setRoom] = useState<RoomKey>('living');
  const [level, setLevel] = useState(1);
  const [items, setItems] = useState<RoomItem[]>(() => buildRoom('living', 1).items);
  const [critters, setCritters] = useState<Critter[]>(() => buildRoom('living', 1).critters);
  const [freeMode, setFreeMode] = useState(false);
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
  const [banner, setBanner] = useState('');
  const wrapRef = useRef<HTMLDivElement>(null);
  const pidRef = useRef(1);
  const levelRef = useRef(1); levelRef.current = level;
  const roomRef = useRef<RoomKey>('living'); roomRef.current = room;
  const bannerRef = useRef(false);
  const fresh = (keepLevel = false) => { const lv = keepLevel ? levelRef.current : 1; const keys: RoomKey[] = ['living', 'kitchen', 'bathroom', 'bedroom']; const k = keys[Math.floor(Math.random() * keys.length)]; const b = buildRoom(k, lv); setRoom(k); if (!keepLevel) setLevel(1); setItems(b.items); setCritters(b.critters); setScore(0); setCombo(0); setShowResume(false); setParticles([]); setFloaters([]); setBanner(''); bannerRef.current = false; try { localStorage.removeItem('psg_room_inprogress'); } catch {} };
  useEffect(() => { try { const raw = localStorage.getItem('psg_room_inprogress'); if (raw) { const d = JSON.parse(raw); if (d && d.items) setShowResume(true); } } catch {} }, []);
  const saveProgress = () => { try { localStorage.setItem('psg_room_inprogress', JSON.stringify({ room: roomRef.current, level: levelRef.current, score, items, critters })); } catch {} };
  useEffect(() => { if (items.length && items.every(v => v.hits >= (freeMode ? 1 : v.hp)) && !bannerRef.current) { bannerRef.current = true; const lv = levelRef.current; setBanner(`LEVEL ${lv} XONG! -> LEVEL ${lv + 1}`); play('gold'); if (!freeMode) { const total = score; setBest(b => { const nb = Math.max(b, total); try { localStorage.setItem('psg_room_best', String(nb)); } catch {} return nb; }); } setTimeout(() => { const nextLv = lv + 1; const keys: RoomKey[] = ['living', 'kitchen', 'bathroom', 'bedroom']; const k = keys[Math.floor(Math.random() * keys.length)]; const b = buildRoom(k, nextLv); setLevel(nextLv); setRoom(k); setItems(b.items); setCritters(b.critters); setBanner(''); bannerRef.current = false; try { localStorage.removeItem('psg_room_inprogress'); } catch {} }, 1200); } }, [items, freeMode]);
  const resume = () => { try { const d = JSON.parse(localStorage.getItem('psg_room_inprogress') || '{}'); if (d.items) { setItems(d.items); setCritters(d.critters || []); if (d.room) setRoom(d.room); setLevel(d.level || 1); setScore(d.score || 0); } } catch {} setShowResume(false); };
  const randomRoom = () => { const others = ROOM_ORDER.filter(r => r !== room); const k = others[Math.floor(Math.random() * others.length)]; const b = buildRoom(k, level); setRoom(k); setItems(b.items); setCritters(b.critters); setBanner(''); bannerRef.current = false; play('pop'); };
  const pickRoom = (k: RoomKey) => { const b = buildRoom(k, level); setRoom(k); setItems(b.items); setCritters(b.critters); setBanner(''); bannerRef.current = false; play('pop'); };
  const spawnBurst = (x: number, y: number, baseColor: string) => { const palette = [baseColor, '#FFC93C', '#E63B2E', '#fff', '#1A1A22', '#3ECF6A']; const list: Particle[] = Array.from({ length: 18 }, (_, i) => { const ang = (i / 18) * Math.PI * 2 + Math.random() * 0.6; const dist = 55 + Math.random() * 95; return { id: pidRef.current++, x, y, dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist - 42 - Math.random() * 40, color: palette[i % palette.length], size: 7 + Math.random() * 10, rot: (Math.random() * 360 - 180) }; }); setParticles(p => [...p, ...list]); setTimeout(() => setParticles(p => p.filter(pt => !list.some(l => l.id === pt.id))), 800); };
  const addFloater = (x: number, y: number, text: string, color: string) => { const fid = pidRef.current++; setFloaters(f => [...f, { id: fid, x, y, text, color }]); setTimeout(() => setFloaters(f => f.filter(v => v.id !== fid)), 980); };
  const hit = (uid: string, e: React.MouseEvent<HTMLButtonElement>) => { const btn = e.currentTarget; const wrap = wrapRef.current; if (!wrap) return; const wr = wrap.getBoundingClientRect(); const br = btn.getBoundingClientRect(); const x = br.left - wr.left + br.width / 2; const y = br.top - wr.top + br.height / 2; const it = items.find(v => v.uid === uid); if (!it) return; const eff = freeMode ? 1 : it.hp; const willBreak = it.hits + 1 >= eff; const boost = 1 + (level - 1) * 0.15; setHammer({ x, y: y - 6, key: Date.now() }); setLastHit(uid); setFlashId(uid); setTimeout(() => setFlashId(null), 220); setTimeout(() => setHammer(null), 340); if (willBreak) { spawnBurst(x, y, it.color); setShakeKey(k => k + 1); play('boom', boost); if (level >= 3) setTimeout(() => play('boom', boost), 90); vibrateIt(vibrate, 35); } else { play('pop'); vibrateIt(vibrate, 12); } const gained = freeMode ? 0 : 10 + Math.min(40, combo * 2); if (!freeMode && gained > 0) addFloater(x, y - 52, `+${gained}`, '#FFC93C'); setItems(prev => prev.map(v => v.uid === uid ? { ...v, hits: Math.min(eff, v.hits + 1) } : v)); if (!freeMode) { setScore(s => s + gained); setCombo(c => c + 1); } };
  const hitCritter = (uid: string, e: React.MouseEvent<HTMLButtonElement>) => { const btn = e.currentTarget; const wrap = wrapRef.current; if (!wrap) return; const wr = wrap.getBoundingClientRect(); const br = btn.getBoundingClientRect(); const x = br.left - wr.left + br.width / 2; const y = br.top - wr.top + br.height / 2; const c = critters.find(v => v.uid === uid); if (!c) return; const willBreak = c.hits + 1 >= c.hp; play(c.scream); if (level >= 3) setTimeout(() => play('boom', 1.1), 90); vibrateIt(vibrate, 25); addFloater(x, y - 52, c.shout, '#fff'); if (willBreak) { spawnBurst(x, y, '#B388FF'); setShakeKey(k => k + 1); if (!freeMode) addFloater(x, y - 80, '+30', '#FFC93C'); } setCritters(prev => prev.map(v => v.uid === uid ? { ...v, hits: Math.min(v.hp, v.hits + 1) } : v)); if (!freeMode) setScore(s => s + (willBreak ? 30 : 5)); };
  const left = items.filter(i => i.hits < (freeMode ? 1 : i.hp)).length;
  const cur = ROOMS[room];
  const renderItem = (it: RoomItem) => { const hp = freeMode ? 1 : it.hp; const broken = it.hits >= hp; const crack = it.hits / hp; const isHit = lastHit === it.uid; const isFlash = flashId === it.uid; return (<button key={it.uid} onClick={(e) => hit(it.uid, e)} className="absolute flex min-w-[92px] flex-col items-center justify-end bg-transparent px-1 py-1" style={{ left: `${it.left}%`, top: `${it.top}%`, transform: `translate(-50%,-50%) scale(${it.scale})`, zIndex: Math.round(it.top) }}>
    {broken ? <><span className="sparkle-pop text-[52px] leading-none">💥</span><span className="mt-1 bg-black px-2 py-1 text-[11px] font-black text-[#FFC93C]">VỠ RỒI!</span></> : <><span className={`relative text-[52px] leading-none ${isHit ? 'whack-squash' : ''} ${isFlash ? 'brightness-150' : ''}`}>{it.emoji}{crack > 0 && <svg className="pixel-crack" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 8 L32 32 L22 44 L42 70 L34 92" stroke="#000" strokeWidth="3" fill="none" />{crack >= 0.5 && <path d="M82 6 L70 30 L84 44 L60 72 L70 94" stroke="#000" strokeWidth="3" fill="none" />}</svg>}</span><span className="item-shadow" /><span className="mt-1 bg-black/60 px-2 py-0.5 text-xs font-black text-white">{it.name}</span><span className="mt-1 flex items-center gap-1">{Array.from({ length: hp }).map((_, i) => <span key={i} className={`block h-[10px] w-[10px] border-2 border-black ${i < hp - it.hits ? 'bg-[#E63B2E]' : 'bg-black/20'}`} />)}<span className="ml-1 text-[11px] font-black text-white drop-shadow-[0_2px_0_#000]">♥ {Math.max(0, hp - it.hits)}/{hp}</span></span>{crack > 0 && <span className="absolute left-1 top-1 bg-black px-1 py-0.5 text-[10px] font-black text-[#FFC93C]">{crack >= 0.5 ? '⚡ NỨT NẶNG!' : '〰️ NỨT RỒI'}</span>}</>}</button>); };
  return <div>
    <ShortHint text={t(lang, 'hintRoom')} />
    <div className="mt-2 flex flex-wrap gap-2">
      <button onClick={() => { setFreeMode(v => !v); fresh(); }} className={`pixel-btn px-4 py-3 font-pixel text-[11px] ${freeMode ? 'bg-[#3ECF6A] text-black' : 'bg-[#FFC93C] text-black'}`}>{freeMode ? t(lang, 'freeOn') : t(lang, 'freeOff')}</button>
      <button onClick={() => fresh()} className="pixel-btn bg-white px-4 py-3 font-pixel text-[11px] text-black">{t(lang, 'pointMode')}</button>
      <button onClick={randomRoom} className="pixel-btn bg-[#8B5CF6] px-4 py-3 font-pixel text-[11px] text-white">🎲 ĐỔI PHÒNG NGẪU NHIÊN</button>
      <button onClick={() => saveProgress()} className="pixel-btn bg-white px-4 py-3 font-pixel text-[11px] text-black">💾 Lưu phòng</button>
    </div>
    <div className="mt-2 flex flex-wrap gap-2">{ROOM_ORDER.map(r => <button key={r} onClick={() => pickRoom(r)} className={`pixel-btn px-4 py-2 text-sm font-black ${r === room ? 'bg-[#FFC93C] text-black' : 'bg-white text-black'}`}>{ROOMS[r].emoji} {ROOMS[r].label}</button>)}</div>
    {showResume && <div className="mt-2 border-4 border-black bg-[#FFF6D6] p-3 text-black"><p className="font-black">{t(lang, 'resumeQ')}</p><div className="mt-2 flex gap-2"><button onClick={resume} className="pixel-btn bg-[#3ECF6A] px-4 py-2 font-black">{t(lang, 'resumeYes')}</button><button onClick={() => fresh()} className="pixel-btn bg-white px-4 py-2 font-black">{t(lang, 'resumeNo')}</button></div></div>}
    <div className="mt-3 flex flex-wrap gap-3"><span className="bg-black/70 px-3 py-2 font-black hud-vw">LEVEL: <span className="text-[#FFC93C]">{level}</span></span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'score')}: <span className="score-vw text-[#FFC93C]">{freeMode ? '—' : score}</span></span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'combo')}: {combo} {combo >= 3 ? '🔥' : ''}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'best')}: {best}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">Còn: {left} món • {cur.emoji} {cur.label}</span>{level >= 2 && <span className="bg-[#8B5CF6] px-3 py-2 font-black hud-vw">👻 Ma / vật: {critters.filter(c => c.hits < c.hp).length} con • +30/con</span>}</div>
    <div ref={wrapRef} key={shakeKey} className={`pixel-room relative mt-4 overflow-hidden border-4 border-black ${shakeKey ? 'shake-hard' : ''}`} style={{ height: 520 }}>
      <div className="pixel-brick-wall absolute inset-x-0 top-0 h-[58%]" style={{ backgroundColor: cur.wall }} />
      <div className="pixel-floor-checker absolute inset-x-0 bottom-0 h-[44%] room-floor-trapezoid" style={{ backgroundColor: cur.floor }} />
      <div className="absolute left-[6%] top-[8%] z-[5] flex flex-col items-center"><div className="pixel-window"><span className="block h-[26px] w-[26px] bg-[#7ED0FF]">☀️</span><span className="block h-[26px] w-[26px] bg-[#7ED0FF]">☁️</span></div><span className="mt-1 bg-black/60 px-1 text-[10px] font-black">CỬA SỔ</span></div>
      <div className="absolute right-[6%] top-[10%] z-[5] flex flex-col items-center"><div className="pixel-painting">🖼️</div><span className="mt-1 bg-black/60 px-1 text-[10px] font-black">TRANH</span></div>
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-3 pt-2"><span className="bg-black/60 px-2 py-1 text-[11px] font-black">{cur.emoji} {cur.label.toUpperCase()} • LEVEL {level} • Bấm đồ để đập</span><span className="bg-black/60 px-2 py-1 text-[11px] font-black">🔨 ĐANG CẦM BÚA • GÓC NHÌN NGƯỜI CHƠI</span></div>
      {items.map(renderItem)}
      {critters.filter(c => c.hits < c.hp).map(c => <button key={c.uid} onClick={(e) => hitCritter(c.uid, e)} className="ghost-float absolute z-30 flex flex-col items-center bg-transparent" style={{ left: `${c.left}%`, top: `${c.top}%`, transform: 'translate(-50%,-50%)' }}><span className="text-[44px] leading-none">{c.emoji}</span><span className="mt-1 bg-black/70 px-2 py-0.5 text-[11px] font-black text-white">{c.name} ♥ {c.hp - c.hits}/{c.hp}</span><span className="mt-1 flex gap-1">{Array.from({ length: c.hp }).map((_, i) => <span key={i} className={`block h-[10px] w-[10px] border-2 border-black ${i < c.hp - c.hits ? 'bg-[#B388FF]' : 'bg-black/20'}`} />)}</span></button>)}
      {banner && <div className="levelup-banner absolute inset-0 z-40 flex items-center justify-center bg-black/60"><div className="border-4 border-black bg-[#FFC93C] px-6 py-4 text-center text-black"><p className="font-pixel text-[13px]">{banner}</p><p className="mt-2 font-black">Đang chuyển phòng ngẫu nhiên…</p></div></div>}
      {hammer && <><span className="hammer-hit" style={{ left: hammer.x, top: hammer.y }}>🔨</span><span className="impact-ring" style={{ left: hammer.x, top: hammer.y }} /><span className="impact-flash" style={{ left: hammer.x, top: hammer.y }} /></>}
      {particles.map(p => <span key={p.id} className="debris" style={{ left: p.x, top: p.y, width: p.size, height: p.size, background: p.color, border: '2px solid #000', ['--dx' as any]: `${p.dx}px`, ['--dy' as any]: `${p.dy}px`, ['--rot' as any]: `${p.rot}deg` }} />)}
      {floaters.map(f => <span key={f.id} className="floater" style={{ left: f.x, top: f.y, color: f.color, fontSize: 22 }}>{f.text}</span>)}
    </div>
    <p className="mt-3 text-sm font-bold text-[#c9b8ff]">Góc nhìn người chơi: tường trên, sàn thang dưới — đồ gần dưới to hơn. Mỗi level random phòng + vị trí + 8 món. HP = gốc + floor(LEVEL×0.7). Đập hết → tự sang LEVEL tiếp sau 1.2s. Từ LEVEL 2: ma/vật bay lơ lửng, đập trúng hét AAAAA! / MEOW! / GÂU! / CHÍT! / GRRR! • +30 khi hạ.</p>
  </div>;
}

// ---------- GAME 2: WHACK - OVAL HOLES - CAP SO NHAN + TOC DO +0.25x ----------
type HateSpawn = { id: number; kind: 'hate' | 'bonus' | 'dont' | 'fake' | 'gold'; emoji: string; label: string; born: number };
const HATE_THRESHOLDS = [100, 200, 400, 800, 1600];
const hateThresholdFor = (lv: number) => lv <= 5 ? HATE_THRESHOLDS[lv - 1] : 1600 * Math.pow(2, lv - 5);
function HateGame({ play, lang, vibrate }: { play: (k: string, boost?: number) => void; lang: Lang; vibrate: boolean }) {
  const [score, setScore] = useState(0); const [level, setLevel] = useState(1); const [best, setBest] = useState(() => Number(localStorage.getItem('psg_hate_best') || 0));
  const [holes, setHoles] = useState<(HateSpawn | null)[]>(Array(9).fill(null)); const [frenzy, setFrenzy] = useState(false); const [msg, setMsg] = useState('');
  const [banner, setBanner] = useState('');
  const [particles, setParticles] = useState<Particle[]>([]); const [floaters, setFloaters] = useState<Floater[]>([]); const [hammer, setHammer] = useState<{ x: number; y: number; key: number } | null>(null); const [shakeKey, setShakeKey] = useState(0); const [flashRed, setFlashRed] = useState(false); const [squash, setSquash] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null); const idRef = useRef(1); const streakRef = useRef(0); const pidRef = useRef(1000); const scoreRef = useRef(0); scoreRef.current = score;
  const levelRef = useRef(1); levelRef.current = level;
  const spawnInterval = Math.max(300, 1150 * Math.pow(0.75, level - 1));
  const lifeTime = Math.max(700, 1450 * Math.pow(0.85, level - 1));
  const threshold = hateThresholdFor(level);
  const mult = 1 + (level - 1) * 0.25;
  useEffect(() => { if (banner) return; const iv = window.setInterval(() => { setHoles(prev => { const next = [...prev]; const empty = next.map((x, i) => x ? -1 : i).filter(i => i >= 0); if (!empty.length) return prev; const idx = empty[Math.floor(Math.random() * empty.length)]; const r = Math.random(); let s: HateSpawn; const nid = idRef.current++; if (r < 0.58) { const hates = [{ e: '📄', l: 'Deadline' }, { e: '📧', l: 'Email' }, { e: '🧾', l: 'Hóa đơn' }, { e: '🔔', l: 'Thông báo' }, { e: '🚗', l: 'Kẹt xe' }]; const h = hates[Math.floor(Math.random() * hates.length)]; s = { id: nid, kind: 'hate', emoji: h.e, label: h.l, born: Date.now() }; } else if (r < 0.74) { const b = [{ e: '❤️', l: 'Tim' }, { e: '🧋', l: 'Trà sữa' }, { e: '👍', l: 'Like' }][Math.floor(Math.random() * 3)]; s = { id: nid, kind: 'bonus', emoji: b.e, label: b.l, born: Date.now() }; } else if (r < 0.84) { s = { id: nid, kind: 'gold', emoji: '⭐', label: 'Vàng hiếm', born: Date.now() }; } else if (r < 0.92) { s = { id: nid, kind: 'fake', emoji: '💵', label: 'Tiền giả', born: Date.now() }; } else { s = { id: nid, kind: 'dont', emoji: '💑', label: 'Người yêu', born: Date.now() }; } next[idx] = s; setTimeout(() => { setHoles(p => p.map(x => x && x.id === nid ? null : x)); }, lifeTime); return next; }); }, spawnInterval); return () => window.clearInterval(iv); }, [level, banner, spawnInterval, lifeTime]);
  const burst = (x: number, y: number, good: boolean) => { const pal = good ? ['#FFC93C', '#3ECF6A', '#fff', '#FF9F1C'] : ['#E63B2E', '#1A1A22', '#9AA3B2', '#fff']; const list: Particle[] = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + Math.random(); const d = 40 + Math.random() * 70; return { id: pidRef.current++, x, y, dx: Math.cos(a) * d, dy: Math.sin(a) * d - 36, color: pal[i % pal.length], size: 6 + Math.random() * 8, rot: Math.random() * 300 - 150 }; }); setParticles(p => [...p, ...list]); setTimeout(() => setParticles(p => p.filter(v => !list.some(l => l.id === v.id))), 750); };
  const penalize = (x: number, y: number, text: string) => { setScore(v => Math.max(0, v - 20)); setMsg(text); play('boom'); setFlashRed(true); setShakeKey(k => k + 1); setTimeout(() => setFlashRed(false), 320); burst(x, y, false); vibrateIt(vibrate, 40); };
  const maybeLevelUp = (newScore: number) => { const th = hateThresholdFor(levelRef.current); if (newScore >= th) { const nl = levelRef.current + 1; setBanner('LEVEL UP! ⚡ NHANH HƠN 25%!'); setHoles(Array(9).fill(null)); setMsg(`LEVEL UP! Lên Lv ${nl} — spawn nhanh hơn 25%!`); play('gold'); vibrateIt(vibrate, 60); setTimeout(() => { setLevel(nl); setBanner(''); }, 800); return true; } return false; };
  const whack = (i: number, e: React.MouseEvent<HTMLButtonElement>) => { const s = holes[i]; const wrap = wrapRef.current; const br = e.currentTarget.getBoundingClientRect(); const wr = wrap?.getBoundingClientRect(); const x = wr ? br.left - wr.left + br.width / 2 : br.width / 2; const y = wr ? br.top - wr.top + 46 : 46; setHammer({ x, y, key: Date.now() }); setSquash(i); setTimeout(() => setSquash(null), 240); setTimeout(() => setHammer(null), 330); if (!s) { setMsg('Hụt rồi, không sao!'); return; } setHoles(prev => { const n = [...prev]; n[i] = null; return n; }); const gain = (base: number) => Math.round(base * (1 + (levelRef.current - 1) * 0.25)); if (s.kind === 'hate') { const g = gain(10); const ns = scoreRef.current + g; setScore(ns); streakRef.current += 1; setMsg(`💥 Đập trúng! +${g} (10 × ${mult.toFixed(2)})`); play('pop'); vibrateIt(vibrate, 15); burst(x, y, true); const fid = pidRef.current++; setFloaters(f => [...f, { id: fid, x, y: y - 20, text: `+${g}`, color: '#FFC93C' }]); setTimeout(() => setFloaters(f => f.filter(v => v.id !== fid)), 900); if (streakRef.current >= 3) { setFrenzy(true); setMsg('FRENZY! 🔥 Đập liên tục đi!'); setTimeout(() => setFrenzy(false), 2600); } maybeLevelUp(ns); } else if (s.kind === 'bonus') { const g = gain(15); const ns = scoreRef.current + g; setScore(ns); setMsg(`✅ + BONUS ${g} • Hồi stress`); play('gold'); burst(x, y, true); maybeLevelUp(ns); } else if (s.kind === 'gold') { const g = gain(25); const ns = scoreRef.current + g; setScore(ns); setMsg(`⭐ HIẾM +${g}!`); play('gold'); burst(x, y, true); maybeLevelUp(ns); } else if (s.kind === 'fake') { penalize(x, y, '⛔ Tiền GIẢ — đừng đập! -20'); } else { penalize(x, y, '⛔ ĐỪNG ĐẬP người yêu! -20'); } setBest(b => { const nb = Math.max(b, scoreRef.current); try { localStorage.setItem('psg_hate_best', String(nb)); } catch {} return nb; }); };
  const progress = Math.min(100, Math.round((score / threshold) * 100));
  return <div>
    <ShortHint text={t(lang, 'hintHate')} />
    <div className="mt-2 flex flex-wrap gap-2"><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'score')}: <span className="score-vw text-[#FFC93C]">{score}</span></span><span className="bg-black/70 px-3 py-2 font-black hud-vw">LEVEL: {level} • ×{mult.toFixed(2)} điểm</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'best')}: {best}</span>{frenzy && <span className="frenzy-pulse bg-[#E63B2E] px-3 py-2 font-black">FRENZY 🔥</span>}</div>
    <div className="mt-2 border-4 border-black bg-black/60 p-2"><p className="text-sm font-black">Còn {Math.max(0, threshold - score)} điểm lên Lv {level + 1} • Ngưỡng: 100 → 200 → 400 → 800 → 1600 (gấp đôi) • Tốc độ Lv {level}: spawn {Math.round(spawnInterval)}ms • ở trên lỗ {Math.round(lifeTime)}ms</p><div className="mt-1 flex gap-1">{Array.from({ length: 20 }).map((_, i) => <span key={i} className={`block h-[12px] flex-1 border border-black ${i < Math.round(progress / 5) ? 'bg-[#FFC93C]' : 'bg-white/20'}`} />)}<span className="ml-2 text-xs font-black">{progress}%</span></div></div>
    {msg && <p className="mt-2 font-black text-white">{msg}</p>}
    <div ref={wrapRef} key={shakeKey} className={`relative mt-3 ${shakeKey ? 'shake-hard' : ''} ${flashRed ? 'ring-4 ring-[#E63B2E]' : ''}`}>
      {banner && <div className="levelup-banner absolute inset-0 z-40 flex items-center justify-center bg-black/50"><div className="border-4 border-black bg-[#FFC93C] px-6 py-4 text-center text-black"><p className="font-pixel text-[13px]">LEVEL UP! ⚡ NHANH HƠN 25%!</p><p className="mt-2 font-black">Đồ cũ đã xóa — 0.8s sau spawn tiếp!</p></div></div>}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">{holes.map((h, i) => <button key={i} onClick={(e) => whack(i, e)} className="hole-oval" aria-label={`Lỗ ${i + 1}`}>
        <span className="hole-oval-inner">
          {h ? <span className={`hole-item ${squash === i ? 'whack-squash' : ''}`} style={{ animationDuration: `${lifeTime}ms` }}><span className="text-[46px] leading-none drop-shadow-[0_4px_0_rgba(0,0,0,.4)] sm:text-[54px]">{h.emoji}</span><span className="mt-1 bg-black/70 px-2 py-0.5 text-xs font-black text-white">{h.label}</span>{h.kind === 'fake' ? <><span className="mt-1 bg-black px-2 py-1 text-[11px] font-black text-white">❌ GIẢ • ĐỪNG ĐẬP</span><span className="text-[26px]">✖️</span></> : null}{h.kind === 'dont' ? <span className="mt-1 bg-[#E63B2E] px-2 py-1 text-[11px] font-black text-white">⛔ ĐỪNG ĐẬP</span> : null}{h.kind === 'bonus' ? <span className="mt-1 bg-[#3ECF6A] px-2 py-1 text-[11px] font-black text-black">✅ + BONUS</span> : null}{h.kind === 'gold' ? <span className="mt-1 bg-[#FFC93C] px-2 py-1 text-[11px] font-black text-black">⭐ HIẾM</span> : null}</span> : <span className="text-white/25 text-2xl">•</span>}
        </span>
        <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-black text-white/50">LỖ {i + 1}</span>
      </button>)}</div>
      {hammer && <><span className="hammer-hit" style={{ left: hammer.x, top: hammer.y }}>🔨</span><span className="impact-ring" style={{ left: hammer.x, top: hammer.y }} /><span className="impact-flash" style={{ left: hammer.x, top: hammer.y }} /></>}
      {particles.map(p => <span key={p.id} className="debris" style={{ left: p.x, top: p.y, width: p.size, height: p.size, background: p.color, border: '2px solid #000', ['--dx' as any]: `${p.dx}px`, ['--dy' as any]: `${p.dy}px`, ['--rot' as any]: `${p.rot}deg` }} />)}
      {floaters.map(f => <span key={f.id} className="floater" style={{ left: f.x, top: f.y, color: f.color, fontSize: 22 }}>{f.text}</span>)}
    </div>
    <p className="mt-3 text-sm font-bold text-[#c9b8ff]">Điểm = base × (1 + (LEVEL-1)×0.25) làm tròn • Ghét +10, bonus +15, hiếm +25, đập nhầm -20. Lên level: đồ cũ xóa hết, banner LEVEL UP! ⚡ NHANH HƠN 25%! + rung + chớp, 0.8s sau spawn tiếp. Lv2 nhanh hơn 25%, Lv3 nhanh hơn ~44% so với Lv1.</p>
  </div>;
}

// ---------- GAME 3: FLY - TU BAN, COT NE FLAPPY + BOSS NOI TIEP + BOSS BAN LAI ----------
type FlyPhase = 'idle' | 'playing' | 'paused' | 'over';
type FlyEnt = { x: number; y: number; w: number; h: number; vx: number; vy: number; emoji: string; hp: number; kind: string; t: number; maxHp?: number };
type FlyParticle = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number };
type Pillar = { x: number; gapY: number; gap: number; passed: boolean; id: number };
type BossBullet = { x: number; y: number; vx: number; vy: number };
const BOSS_LIST = [
  { emoji: '🐲', name: 'Rồng', hp: 6 }, { emoji: '👹', name: 'Quỷ', hp: 8 }, { emoji: '👻', name: 'Vua Ma', hp: 10 }, { emoji: '🤖', name: 'Robot', hp: 12 }, { emoji: '👽', name: 'Alien', hp: 14 },
];
const bossFor = (bossNo: number) => { const base = BOSS_LIST[(bossNo - 1) % BOSS_LIST.length]; const extra = Math.floor((bossNo - 1) / BOSS_LIST.length) * 2; return { ...base, hp: base.hp + extra, maxHp: base.hp + extra }; };

// ---------- GAME 3 HERO: SIÊU NHÂN PIXEL - LUON DUNG THANG, KHONG XOAY ----------
// drawSuperman(ctx, x, y, size, t)
function drawSuperman(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, t: number) {
  // Hero luon upright: KHONG rotate, KHONG xoay 90 do. Chi bob nhe theo t.
  const yy = y + Math.sin(t * 3) * 2;
  const u = size / 22; // 1 pixel block
  const R = (dx: number, dy: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color; ctx.fillRect(x + dx * u, yy + dy * u, w * u, h * u);
    ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.strokeRect(x + dx * u, yy + dy * u, w * u, h * u);
  };
  // --- Vet lua vang cam phia sau (khi ban / bay nhanh): nhap nhay theo t ---
  const flameLen = 3 + Math.sin(t * 20) * 1.2;
  R(-13.5, -1.5, flameLen, 1.2, '#FF9F1C');
  R(-15, -0.5, flameLen + 1, 1.2, '#FFC93C');
  R(-13.5, 0.8, flameLen, 1.2, '#FF6B00');
  // --- Ao choang do bay phia sau: 3 o pixel do luon song theo t ---
  const w1 = Math.sin(t * 6) * 1.2, w2 = Math.sin(t * 6 + 1.2) * 1.2, w3 = Math.sin(t * 6 + 2.4) * 1.2;
  R(-11, -4 + w1, 3, 2, '#E63B2E');
  R(-13, -1 + w2, 3, 2, '#C1271A');
  R(-11, 2 + w3, 3, 2, '#E63B2E');
  // --- Chan duoi thang phia sau (trai xuong - phia sau huong bay), giay do ---
  R(-4, 4, 2.5, 3, '#1E5BD6'); R(-5.5, 6.5, 2.5, 2.5, '#1E5BD6'); R(-7, 8.5, 2.5, 2, '#E63B2E');
  R(1, 4, 2.5, 3, '#1E5BD6'); R(0, 6.5, 2.5, 2.5, '#1E5BD6'); R(-1, 8.5, 2.5, 2, '#E63B2E');
  // --- Than ao xanh duong + that lung vang ---
  R(-3.5, -4, 7, 8, '#1E5BD6');
  R(-3.5, 1.5, 7, 1.5, '#FFC93C');
  R(-0.8, 1.5, 1.6, 1.5, '#FFD93C');
  // --- Khien vang hinh thoi + chu S do o nguc ---
  R(-1.5, -3.2, 3, 1, '#FFC93C'); R(-2.2, -2.2, 4.4, 1, '#FFC93C'); R(-1.5, -1.2, 3, 1, '#FFC93C'); R(-0.7, -0.2, 1.4, 1, '#FFC93C');
  ctx.fillStyle = '#E63B2E'; ctx.font = `bold ${Math.max(8, u * 2.2)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('S', x + 0 * u, yy - 1.6 * u);
  // --- Tay trai co (ben trai than) ---
  R(-5.5, -3.5, 2, 2.5, '#1E5BD6'); R(-5.5, -1, 2, 2.5, '#1E5BD6'); R(-4.5, 0.5, 2, 1.8, '#E63B2E');
  // --- Tay phai dam thang ve truoc (huong bay -> phai) ---
  R(3.5, -3.5, 4, 2.2, '#1E5BD6'); R(7.5, -3.5, 2.5, 2.8, '#E63B2E');
  // --- Dau: toc den, mat da, mat kinh / mat na xanh ---
  R(-3, -10, 6, 5.5, '#FFC9A3');
  R(-3.5, -11.5, 7, 2, '#111111'); R(-3.5, -10.5, 1, 1.5, '#111111'); R(2.5, -10.5, 1, 1.5, '#111111');
  R(-3, -8.5, 6, 1.8, '#1E5BD6');
  ctx.fillStyle = '#000'; ctx.fillRect(x - 1.8 * u, yy - 8 * u, 0.9 * u, 0.9 * u); ctx.fillRect(x + 0.9 * u, yy - 8 * u, 0.9 * u, 0.9 * u);
  // --- Vien den 2px quanh than ---
  ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.strokeRect(x - 3.5 * u, yy - 11.5 * u, 7 * u, 22 * u);
}
function FlyGame({ play, lang, vibrate }: { play: (k: string, boost?: number) => void; lang: Lang; vibrate: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<FlyPhase>('idle');
  const [relax, setRelax] = useState(false);
  const [stormOn, setStormOn] = useState(true);
  const [best, setBest] = useState(() => Number(localStorage.getItem('psg_fly_best') || 0));
  const [hud, setHud] = useState({ score: 0, dist: 0, hearts: 3, kills: 0, stars: 0, level: 1, bossLabel: 'BOSS — chưa xuất hiện' });
  const phaseRef = useRef<FlyPhase>('idle'); phaseRef.current = phase;
  const relaxRef = useRef(false); relaxRef.current = relax;
  const stormRef = useRef(true); stormRef.current = stormOn;
  const holdingRef = useRef<'up' | 'down' | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const g = useRef({ y: 210, vy: 0, score: 0, dist: 0, hearts: 3, kills: 0, stars: 0, shootCd: 0, spawnCd: 0, boss: null as null | FlyEnt, bossCd: 0, flash: 0, shake: 0, time: 0, clouds: [] as { x: number; y: number; s: number; v: number }[], bullets: [] as FlyEnt[], foes: [] as FlyEnt[], pickups: [] as FlyEnt[], traps: [] as FlyEnt[], parts: [] as FlyParticle[], lightning: 0, bossWarn: false, pillars: [] as Pillar[], pillarCd: 1.5, pillarId: 1, bossBullets: [] as BossBullet[], bossShootCd: 0.9, bossNo: 1, bossRest: 0, bossBanner: '', bossBannerT: 0, redFlash: 0 });
  useEffect(() => { const dn = (e: KeyboardEvent) => { keysRef.current[e.key] = true; if (['ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault(); }; const up = (e: KeyboardEvent) => { keysRef.current[e.key] = false; }; window.addEventListener('keydown', dn); window.addEventListener('keyup', up); return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', up); }; }, []);
  const start = () => { const s = g.current; s.y = 210; s.vy = 0; s.score = 0; s.dist = 0; s.hearts = 3; s.kills = 0; s.stars = 0; s.shootCd = 0; s.spawnCd = 0; s.boss = null; s.bossCd = 0; s.flash = 0; s.shake = 0; s.time = 0; s.bullets = []; s.foes = []; s.pickups = []; s.traps = []; s.parts = []; s.lightning = 0; s.bossWarn = false; s.pillars = []; s.pillarCd = 1.5; s.bossBullets = []; s.bossShootCd = 0.9; s.bossNo = 1; s.bossRest = 0; s.bossBanner = ''; s.bossBannerT = 0; s.redFlash = 0; s.clouds = Array.from({ length: 10 }, (_, i) => ({ x: i * 90, y: 20 + Math.random() * 340, s: 0.6 + Math.random() * 1.2, v: 0.4 + Math.random() * 0.8 })); setHud({ score: 0, dist: 0, hearts: 3, kills: 0, stars: 0, level: 1, bossLabel: 'BOSS — chưa xuất hiện' }); setPhase('playing'); };
  useEffect(() => {
    if (phase !== 'playing') return;
    let raf = 0; let last = performance.now();
    const explode = (x: number, y: number, colors: string[]) => { for (let i = 0; i < 22; i++) { const a = Math.random() * Math.PI * 2; const d = 40 + Math.random() * 110; g.current.parts.push({ x, y, vx: Math.cos(a) * d, vy: Math.sin(a) * d - 40, life: 0.6 + Math.random() * 0.4, color: colors[i % colors.length], size: 5 + Math.random() * 9 }); } };
    const loseHeart = (x: number, y: number) => { const s = g.current; s.hearts -= 1; s.shake = 0.3; s.flash = 0.15; s.redFlash = 0.35; play('boom'); vibrateIt(vibrate, 50); explode(x, y, ['#E63B2E', '#fff']); };
    const loop = (now: number) => {
      if (phaseRef.current !== 'playing') return;
      const dt = Math.min(0.033, (now - last) / 1000); last = now; const s = g.current; s.time += dt; s.dist += dt * 28;
      const flyLevel = 1 + Math.floor(s.dist / 500);
      const up = holdingRef.current === 'up' || keysRef.current['ArrowUp'] || keysRef.current['w'] || keysRef.current['W'] || keysRef.current[' '];
      const down = holdingRef.current === 'down' || keysRef.current['ArrowDown'] || keysRef.current['s'] || keysRef.current['S'];
      if (up) s.vy -= 620 * dt; else if (down) s.vy += 620 * dt; else s.vy += 340 * dt;
      s.vy = Math.max(-260, Math.min(300, s.vy)); s.y += s.vy * dt;
      if (s.y < 30) { s.y = 30; s.vy = Math.max(0, s.vy); } if (s.y > 390) { s.y = 390; s.vy = Math.min(0, s.vy); }
      s.shootCd -= dt; if (s.shootCd <= 0) { s.shootCd = 0.38; s.bullets.push({ x: 118, y: s.y, w: 18, h: 8, vx: 520, vy: 0, emoji: '🔥', hp: 1, kind: 'bullet', t: 0 }); play('pop'); }
      s.spawnCd -= dt; if (s.spawnCd <= 0) { s.spawnCd = relaxRef.current ? 1.1 : 0.85; const r = Math.random(); const y = 40 + Math.random() * 320; if (r < 0.45) s.foes.push({ x: 850, y, w: 40, h: 40, vx: -(150 + Math.random() * 80), vy: 0, emoji: r < 0.22 ? '👹' : '👾', hp: 1, kind: 'foe', t: 0 }); else if (r < 0.68) s.pickups.push({ x: 850, y, w: 30, h: 30, vx: -170, vy: 0, emoji: r < 0.55 ? '⭐' : '❤️', hp: 1, kind: r < 0.55 ? 'star' : 'heart', t: 0 }); else if (!relaxRef.current && r < 0.88) s.traps.push({ x: 850, y, w: 34, h: 34, vx: -200, vy: 0, emoji: '💣', hp: 1, kind: 'trap', t: 0 }); }
      if (!relaxRef.current) { s.pillarCd -= dt; if (s.pillarCd <= 0) { s.pillarCd = 2.4; const gap = Math.max(110, 150 - flyLevel * 6); const gapY = 110 + Math.random() * 200; s.pillars.push({ x: 850, gapY, gap, passed: false, id: s.pillarId++ }); } }
      for (const p of s.pillars) p.x -= 185 * dt; s.pillars = s.pillars.filter(p => p.x > -90);
      if (s.bossBannerT > 0) s.bossBannerT -= dt;
      if (!relaxRef.current && s.bossRest > 0) { s.bossRest -= dt; if (s.bossRest <= 0 && !s.boss) { const info = bossFor(s.bossNo); s.boss = { x: 780, y: 160, w: 72, h: 72, vx: -30, vy: 40, emoji: info.emoji, hp: info.hp, maxHp: info.maxHp, kind: 'boss', t: 0 }; s.bossShootCd = 0.9; } }
      if (!relaxRef.current && !s.boss && s.bossRest <= 0 && s.kills >= 8) { const info = bossFor(s.bossNo); s.boss = { x: 780, y: 160, w: 72, h: 72, vx: -30, vy: 40, emoji: info.emoji, hp: info.hp, maxHp: info.maxHp, kind: 'boss', t: 0 }; s.bossWarn = true; }
      if (s.boss) { const b = s.boss; b.t += dt; b.x += Math.sin(b.t) * 12 * dt; b.y = 160 + Math.sin(b.t * 1.4) * 90; s.bossShootCd -= dt; if (s.bossShootCd <= 0) { s.bossShootCd = 0.9; const vy = Math.max(-40, Math.min(40, s.y - b.y)); s.bossBullets.push({ x: b.x - 42, y: b.y, vx: -280, vy }); play('boom', 0.7); } if (b.hp <= 0) { const info = bossFor(s.bossNo); explode(b.x, b.y, ['#E63B2E', '#FFC93C', '#fff', '#3ECF6A']); s.score += 150; s.kills += 1; s.bossBanner = `HẠ BOSS ${s.bossNo} ${info.emoji} ${info.name}! +150`; s.bossBannerT = 1.5; s.bossNo += 1; s.boss = null; s.bossRest = 3; play('boom'); vibrateIt(vibrate, 40); } }
      if (stormRef.current && !relaxRef.current && Math.random() < 0.006) { s.lightning = 0.22; s.flash = 0.18; play('boom'); }
      if (s.lightning > 0) s.lightning -= dt; if (s.flash > 0) s.flash -= dt; if (s.shake > 0) s.shake -= dt; if (s.redFlash > 0) s.redFlash -= dt;
      const move = (a: FlyEnt[]) => { for (const e of a) { e.x += e.vx * dt; e.y += (e.vy || 0) * dt; e.t += dt; } return a.filter(e => e.x > -80 && e.x < 900); };
      s.bullets = move(s.bullets); s.foes = move(s.foes); s.pickups = move(s.pickups); s.traps = move(s.traps);
      for (const bb of s.bossBullets) { bb.x += bb.vx * dt; bb.y += bb.vy * dt; } s.bossBullets = s.bossBullets.filter(bb => bb.x > -40 && bb.y > -20 && bb.y < 440);
      for (const c of s.clouds) { c.x -= (22 + c.v * 40) * dt; if (c.x < -120) { c.x = 860; c.y = 20 + Math.random() * 340; } }
      for (const b of s.bullets) { for (const f of s.foes) { if (Math.abs(b.x - f.x) < 36 && Math.abs(b.y - f.y) < 34) { b.x = -999; f.hp = 0; s.score += 20; s.kills += 1; explode(f.x, f.y, ['#FFC93C', '#E63B2E', '#fff']); play('boom'); } } if (s.boss && Math.abs(b.x - s.boss.x) < 58 && Math.abs(b.y - s.boss.y) < 52) { b.x = -999; s.boss.hp -= 1; s.score += 15; explode(b.x, s.boss.y, ['#FFC93C', '#fff']); s.shake = 0.15; play('boom'); } for (const bb of s.bossBullets) { if (Math.abs(b.x - bb.x) < 22 && Math.abs(b.y - bb.y) < 22) { b.x = -999; bb.x = -999; s.score += 5; explode(bb.x, bb.y, ['#FF9F1C', '#fff']); play('pop'); } } }
      s.bullets = s.bullets.filter(b => b.x > -50); s.bossBullets = s.bossBullets.filter(bb => bb.x > -40); s.foes = s.foes.filter(f => f.hp > 0);
      const hx = 84; const overlap = (e: FlyEnt, pad: number) => Math.abs(e.x - hx) < 34 + pad && Math.abs(e.y - s.y) < 32 + pad;
      for (const f of s.foes) if (overlap(f, 0)) { f.hp = 0; if (!relaxRef.current) loseHeart(f.x, s.y); else explode(f.x, s.y, ['#E63B2E', '#fff']); }
      s.foes = s.foes.filter(f => f.hp > 0);
      for (const pItem of s.pickups) if (overlap(pItem, 6)) { pItem.x = -999; if (pItem.kind === 'star') { s.score += 25; s.stars += 1; } else { s.hearts = Math.min(5, s.hearts + 1); } play('gold'); }
      s.pickups = s.pickups.filter(e => e.x > -50);
      for (const tr of s.traps) if (overlap(tr, 0)) { tr.x = -999; if (!relaxRef.current) loseHeart(tr.x, s.y); }
      s.traps = s.traps.filter(e => e.x > -50);
      for (const bb of [...s.bossBullets]) if (Math.abs(bb.x - hx) < 28 && Math.abs(bb.y - s.y) < 28) { bb.x = -999; if (!relaxRef.current) loseHeart(hx, s.y); }
      s.bossBullets = s.bossBullets.filter(bb => bb.x > -40);
      for (const p of [...s.pillars]) { const topH = p.gapY - p.gap / 2; const botY = p.gapY + p.gap / 2; const hitX = hx + 22 > p.x && hx - 22 < p.x + 64; if (hitX && (s.y - 22 < topH || s.y + 22 > botY)) { s.pillars = s.pillars.filter(pp => pp.id !== p.id); if (!relaxRef.current) loseHeart(p.x + 32, s.y); } }
      if (s.boss && overlap(s.boss, 10) && !relaxRef.current) { s.hearts -= 1; s.shake = 0.3; s.boss.x += 60; play('boom'); }
      for (const pt of s.parts) { pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 260 * dt; pt.life -= dt; } s.parts = s.parts.filter(p => p.life > 0);
      const bossInfo = s.boss ? bossFor(s.bossNo) : null;
      const bossLabel = s.boss && bossInfo ? `BOSS ${s.bossNo} ${bossInfo.emoji} ${bossInfo.name} HP ${Math.max(0, s.boss.hp)}/${bossInfo.maxHp}` : s.bossRest > 0 ? `BOSS ${s.bossNo} sắp tới…` : 'BOSS — hạ 8 quái để gặp BOSS';
      setHud(prev => (prev.score === s.score && prev.dist === Math.floor(s.dist) && prev.hearts === s.hearts && prev.kills === s.kills && prev.stars === s.stars && prev.level === flyLevel && prev.bossLabel === bossLabel ? prev : { score: s.score, dist: Math.floor(s.dist), hearts: s.hearts, kills: s.kills, stars: s.stars, level: flyLevel, bossLabel }));
      if (s.hearts <= 0) { setPhase('over'); setBest(b => { const nb = Math.max(b, s.score); try { localStorage.setItem('psg_fly_best', String(nb)); } catch {} return nb; }); return; }
      const cv = canvasRef.current; if (cv) { const ctx = cv.getContext('2d'); if (ctx) { ctx.save(); if (s.shake > 0) ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10); const grad = ctx.createLinearGradient(0, 0, 0, 420); grad.addColorStop(0, '#7ED0FF'); grad.addColorStop(1, '#CDEFFF'); ctx.fillStyle = grad; ctx.fillRect(-10, -10, 860, 440); ctx.fillStyle = 'rgba(255,255,255,.85)'; for (const c of s.clouds) { ctx.beginPath(); ctx.ellipse(c.x, c.y, 52 * c.s, 20 * c.s, 0, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = '#5BAE4A'; ctx.fillRect(-10, 392, 860, 36); ctx.fillStyle = '#8A5A2B'; ctx.fillRect(-10, 408, 860, 20); if (s.flash > 0) { ctx.fillStyle = `rgba(255,255,190,${Math.min(0.7, s.flash * 3)})`; ctx.fillRect(-10, -10, 860, 440); } if (s.redFlash > 0) { ctx.fillStyle = `rgba(230,59,46,${Math.min(0.45, s.redFlash)})`; ctx.fillRect(-10, -10, 860, 440); } if (s.lightning > 0) { ctx.strokeStyle = '#FFF6A0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(420, 0); ctx.lineTo(400, 110); ctx.lineTo(430, 110); ctx.lineTo(405, 220); ctx.stroke(); }
        for (const p of s.pillars) { const topH = p.gapY - p.gap / 2; const botY = p.gapY + p.gap / 2; ctx.fillStyle = '#2E9E3A'; ctx.fillRect(p.x, 0, 64, topH); ctx.fillRect(p.x, botY, 64, 420 - botY); ctx.fillStyle = '#3ECF6A'; ctx.fillRect(p.x + 6, 0, 52, topH); ctx.fillRect(p.x + 6, botY, 52, 420 - botY); ctx.fillStyle = '#1E6B26'; ctx.fillRect(p.x - 6, topH - 18, 76, 18); ctx.fillRect(p.x - 6, botY, 76, 18); ctx.strokeStyle = '#000'; ctx.lineWidth = 4; ctx.strokeRect(p.x, 0, 64, topH); ctx.strokeRect(p.x, botY, 64, 420 - botY); ctx.strokeRect(p.x - 6, topH - 18, 76, 18); ctx.strokeRect(p.x - 6, botY, 76, 18); ctx.fillStyle = '#000'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('CỘT', p.x + 32, topH - 24); ctx.fillText('CỘT', p.x + 32, botY + 30); }
        drawSuperman(ctx, hx, s.y, 52, s.time);
        for (const b of s.bullets) { ctx.fillStyle = 'rgba(255,159,28,.55)'; ctx.beginPath(); ctx.arc(b.x - 14, b.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FFD93C'; ctx.beginPath(); ctx.arc(b.x - 6, b.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(b.x, b.y - 3, 16, 6); }
        for (const bb of s.bossBullets) { ctx.fillStyle = 'rgba(255,80,0,.5)'; ctx.fillRect(bb.x - 22, bb.y - 4, 22, 8); ctx.fillStyle = '#FF6B00'; ctx.beginPath(); ctx.arc(bb.x, bb.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FFC93C'; ctx.beginPath(); ctx.arc(bb.x, bb.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#000'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('🔥', bb.x, bb.y); }
        for (const f of s.foes) { ctx.font = '38px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.emoji, f.x, f.y); }
        for (const pItem of s.pickups) { ctx.font = '30px serif'; ctx.fillText(pItem.emoji, pItem.x, pItem.y); }
        for (const tr of s.traps) { ctx.font = '32px serif'; ctx.fillText(tr.emoji, tr.x, tr.y); }
        if (s.boss) { const info = bossFor(s.bossNo); ctx.font = '68px serif'; ctx.fillText(info.emoji, s.boss.x, s.boss.y); ctx.fillStyle = '#000'; ctx.fillRect(s.boss.x - 40, s.boss.y - 58, 80, 10); ctx.fillStyle = '#E63B2E'; ctx.fillRect(s.boss.x - 40, s.boss.y - 58, 80 * Math.max(0, s.boss.hp / info.maxHp), 10); ctx.fillStyle = '#000'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(`BOSS ${s.bossNo} ${info.name} ${Math.max(0, s.boss.hp)}/${info.maxHp} HP`, s.boss.x, s.boss.y - 68); }
        if (s.bossBannerT > 0) { ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(160, 170, 520, 60); ctx.fillStyle = '#FFC93C'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(s.bossBanner, 420, 207); }
        for (const pt of s.parts) { ctx.fillStyle = pt.color; ctx.fillRect(pt.x, pt.y, pt.size, pt.size); }
        ctx.fillStyle = '#000'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(`ĐIỂM ${s.score}   ♥ ${s.hearts}   ⭐ ${s.stars}   LEVEL ${flyLevel}`, 12, 24); ctx.textAlign = 'right'; ctx.fillText(`${Math.floor(s.dist)}m`, 828, 24); ctx.restore(); } }
      raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf); }, [phase, vibrate]);
  const bindHold = (dir: 'up' | 'down') => ({ onPointerDown: (e: React.PointerEvent) => { e.preventDefault(); holdingRef.current = dir; }, onPointerUp: () => { holdingRef.current = null; }, onPointerLeave: () => { holdingRef.current = null; }, onPointerCancel: () => { holdingRef.current = null; } });
  return <div>
    <ShortHint text="Giữ chuột / giữ nút / giữ phím ↑ để bay lên • Thả = rơi • Tự bắn luôn, không cần bấm bắn • Né CỘT xanh • BOSS bắn lửa lại!" />
    <div className="mt-2 flex flex-wrap gap-2">
      <button onClick={() => setRelax(v => !v)} className={`pixel-btn px-3 py-2 text-xs font-black ${relax ? 'bg-[#3ECF6A] text-black' : 'bg-white text-black'}`}>{relax ? t(lang, 'relaxOn') : t(lang, 'relaxOff')}</button>
      <button onClick={() => setStormOn(v => !v)} className="pixel-btn bg-white px-3 py-2 text-xs font-black text-black">{stormOn ? t(lang, 'stormOn') : t(lang, 'stormOff')}</button>
      <span className="pixel-btn bg-white px-3 py-2 text-xs font-black text-black">⚡ Tự bắn: Bật • Không cần nút bắn</span>
      {phase === 'playing' ? <button onClick={() => setPhase('paused')} className="pixel-btn bg-[#FFC93C] px-3 py-2 text-xs font-black text-black">{t(lang, 'pause')}</button> : null}
    </div>
    <div className="mt-2 flex flex-wrap gap-2"><span className="bg-black/70 px-3 py-2 font-black hud-vw">LEVEL: {hud.level}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{hud.bossLabel}</span><span className="bg-black/70 px-3 py-2 font-black hud-vw">{t(lang, 'distance')}: {hud.dist}m • {t(lang, 'score')}: {hud.score}</span></div>
    <p className="mt-2 text-sm font-bold text-white">CỘT né Flappy: mỗi ~2.4s 1 cặp cột xanh, khe hở gap = max(110, 150 - LEVEL×6). Đụng cột = mất 1 tim + rung + chớp đỏ + cột biến mất (không chết ngay). BOSS nối tiếp đến khi chết: 🐲 Rồng 6 → 👹 Quỷ 8 → 👻 Vua Ma 10 → 🤖 Robot 12 → 👽 Alien 14, rồi lặp lại HP +2/vòng. Hạ BOSS +150, nghỉ 1s, BOSS tiếp sau ~3s. BOSS bắn đạn lửa mỗi 0.9s — đạn của bạn phá được đạn lửa (+5).</p>
    <div className="relative mt-3 border-4 border-black bg-[#7ED0FF]">
      <canvas ref={canvasRef} width={840} height={420} className="block w-full touch-none select-none" style={{ aspectRatio: '2 / 1' }} onPointerDown={(e) => { e.preventDefault(); holdingRef.current = 'up'; }} onPointerUp={() => { holdingRef.current = null; }} onPointerLeave={() => { holdingRef.current = null; }} onPointerCancel={() => { holdingRef.current = null; }} />
      {phase === 'idle' && <div className="absolute inset-0 flex items-center justify-center bg-black/30 p-4"><div className="pop-in w-full max-w-[480px] border-4 border-black bg-[#FFFEF2] p-5 text-center text-black"><div className="font-pixel text-[18px] text-[#E63B2E]">SIÊU NHÂN</div><h3 className="font-pixel mt-2 text-[12px]">{t(lang, 'g3Title')}</h3><p className="mt-2 text-sm font-bold">Siêu Nhân bay, bắn quái, né cột, đánh Boss Rồng. Siêu Nhân tự bắn hạ quái, né CỘT xanh, né đạn lửa của BOSS. Nhặt sao +25, tim +1 tim. Đụng bẫy / cột / đạn lửa chỉ mất 1 tim. BOSS nối tiếp đến khi chết!</p><button onClick={start} className="pixel-btn mt-4 w-full bg-[#3ECF6A] py-4 font-pixel text-[11px] text-black">▶ {t(lang, 'startFly')}</button></div></div>}
      {phase === 'paused' && <div className="absolute inset-0 flex items-center justify-center bg-black/50"><div className="pop-in border-4 border-black bg-white p-5 text-center text-black"><p className="font-pixel text-[12px]">Tạm dừng</p><button onClick={() => setPhase('playing')} className="pixel-btn mt-3 w-full bg-[#3ECF6A] py-3 font-black">{t(lang, 'resume')}</button></div></div>}
      {phase === 'over' && <div className="absolute inset-0 flex items-center justify-center bg-black/40"><div className="pop-in border-4 border-black bg-white p-5 text-center text-black"><div className="text-[44px]">❤️</div><p className="font-pixel mt-2 text-[12px]">{t(lang, 'gameOver')}</p><p className="mt-2 font-bold">{t(lang, 'gameOverDesc')} Điểm: {hud.score}</p><button onClick={start} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black">{t(lang, 'replay')}</button></div></div>}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      <button {...bindHold('up')} className="fly-btn pixel-btn min-h-[84px] flex-1 bg-[#2E6BFF] px-4 py-4 font-pixel text-[12px] text-white">▲ BAY LÊN</button>
      <button {...bindHold('down')} className="fly-btn pixel-btn min-h-[84px] flex-1 bg-[#FF9F1C] px-4 py-4 font-pixel text-[12px] text-black">▼ HẠ XUỐNG</button>
    </div>
    <p className="mt-2 text-sm font-bold text-white">Điểm: {hud.score} • {t(lang, 'best')}: {best} • {t(lang, 'distance')}: {hud.dist}m • Hạ quái: {hud.kills} • Tim: ♥ {hud.hearts} + số, không chỉ màu • Sao: +25 có chữ • LEVEL: {hud.level} • {hud.bossLabel}</p>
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
        <article className="game-card pop-in"><img src="/card-smash.jpg" alt="Đập phòng" style={{ width: '100%', height: '180px', objectFit: 'cover', imageRendering: 'pixelated', border: '3px solid #000', display: 'block' }} /><div className="game-card-body"><h2 className="font-pixel text-[13px] text-white">01 • {t(lang, 'g1Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">4 phòng thật: Phòng khách (TV, Sofa), Bếp (Nồi, Tủ lạnh), Phòng tắm (Gương, Bồn cầu), Phòng ngủ (Giường, Tủ). Đồ chia zone tường / sàn, emoji to + bóng đổ. Nút ĐỔI PHÒNG NGẪU NHIÊN + 4 nút chọn phòng. Đồ nứt dần rồi vỡ tan, mảnh pixel văng tung tóe.</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {roomBest} • {t(lang, 'g1Tag')}</p><button onClick={() => setScreen('room')} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
        <article className="game-card pop-in"><img src="/card-whack.jpg" alt="Đập thứ đáng ghét" style={{ width: '100%', height: '180px', objectFit: 'cover', imageRendering: 'pixelated', border: '3px solid #000', display: 'block' }} /><div className="game-card-body"><h2 className="font-pixel text-[13px] text-white">02 • {t(lang, 'g2Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">Lỗ OVAL: mỗi lỗ là oval tối, đồ trồi lên từ dưới lỗ rồi tự thụt xuống sau 1.45 giây. Deadline, email, hóa đơn, kẹt xe... thò lên là đập. Tim và trà sữa là bonus. Tiền giả / người yêu thì đừng đập — trừ điểm + rung đỏ.</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {hateBest} • {t(lang, 'g2Tag')}</p><button onClick={() => setScreen('hate')} className="pixel-btn mt-3 w-full bg-[#FFC93C] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
        <article className="game-card pop-in"><img src="/card-fly.jpg" alt="Siêu nhân bay bắn rồng" style={{ width: '100%', height: '180px', objectFit: 'cover', imageRendering: 'pixelated', border: '3px solid #000', display: 'block' }} /><div className="game-card-body"><h2 className="font-pixel text-[13px] text-white">03 • {t(lang, 'g3Title')}</h2><p className="mt-2 flex-1 text-sm font-bold text-[#d9cfff]">Siêu Nhân bay, bắn quái, né cột, đánh Boss Rồng. Tự bắn luôn mỗi 0.38 giây. Giữ chuột trái / giữ nút ▲ BAY LÊN / phím ↑ W Space để bay lên, thả = rơi, ▼ HẠ XUỐNG / ↓ S để hạ. Siêu Nhân đứng thẳng, không xoay nằm sấp. Đạn vệt lửa, sấm sét, Boss Rồng 6 HP.</p><p className="text-xs font-black text-[#FFC93C]">{t(lang, 'best')}: {flyBest} • {t(lang, 'g3Tag')}</p><button onClick={() => setScreen('fly')} className="pixel-btn mt-3 w-full bg-[#3ECF6A] py-3 font-black text-black">{t(lang, 'playNow')} →</button></div></article>
      </section>
      <section className="mt-6 border-4 border-black bg-[#FFFEF2] p-4 text-black"><h2 className="font-pixel text-[12px]">GÓP Ý CHO GAME — GIÚP MÌNH LÀM TỐT HƠN</h2><p className="mt-2 text-sm font-bold">Chơi xong, bạn điền giúp mình form 1 phút nhé.</p><a href="https://docs.google.com/forms/d/1LRNmEzBSeyeOijxde0D3FwK7USGJllgzHwikpOr-Vek/viewform" target="_blank" rel="noreferrer" className="pixel-btn mt-3 inline-block bg-[#FFC93C] px-4 py-3 font-black">📝 {t(lang, 'feedback')} →</a></section>
      <section className="mt-6 grid gap-3 sm:grid-cols-3"><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">🔨 Đập đã tay</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Búa bổ, nứt dần, nổ văng mảnh, rung màn hình, + điểm bay lên. 4 phòng thật để đập.</p></div><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">⚡ Bay có action</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Tự bắn luôn, đạn vệt lửa, quái nổ mảnh, sấm sét, Boss Rồng 6 HP, hero đứng thẳng.</p></div><div className="border-4 border-black bg-[#1D1836] p-4"><h3 className="font-black text-white">Nhẹ nhàng thôi</h3><p className="mt-1 text-sm font-bold text-[#c9b8ff]">Không thua gắt, không chóng mặt, chơi theo nhịp của bạn.</p></div></section>
    </main>}
    {screen === 'room' && <GameShell title={t(lang, 'g1Title')} onHome={() => setScreen('home')}><SmashRoom play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {screen === 'hate' && <GameShell title={t(lang, 'g2Title')} onHome={() => setScreen('home')}><HateGame play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {screen === 'fly' && <GameShell title={t(lang, 'g3Title')} onHome={() => setScreen('home')}><FlyGame play={play} lang={lang} vibrate={vibrate} /></GameShell>}
    {showBreak && <div className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 border-4 border-black bg-[#FFF6D6] px-4 py-3 text-center text-black shadow-[0_8px_0_#000]"><p className="font-black">💧 {t(lang, 'breakMsg')}</p><div className="mt-2 flex justify-center gap-2"><button onClick={() => { setShowBreak(false); setBreakKey(k => k + 1); }} className="pixel-btn bg-[#3ECF6A] px-4 py-2 font-black">{t(lang, 'keepPlaying')}</button><button onClick={() => { setShowBreak(false); setBreakKey(k => k + 1); }} className="pixel-btn bg-white px-4 py-2 font-black">{t(lang, 'takeBreak')}</button></div></div>}
    <footer className="border-t-4 border-black px-4 py-6 text-center"><p className="font-pixel text-[10px] text-[#c9b8ff]">CHƠI ĐỂ VUI, KHÔNG ĐỂ THẮNG</p><p className="mt-2 text-sm font-bold text-[#8f7fd8]">Mệt thì nghỉ một chút, uống nước, rồi chơi tiếp nếu muốn.</p></footer>
  </div>;
}
