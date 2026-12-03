# Pixel Xả Stress — Project deploy được

Game pixel xả stress: 3 game — Đập Phòng / Đập Thứ Đáng Ghét / Siêu Nhân Bắn Quái.
Bản này chạy độc lập, không phụ thuộc artifact. Điểm lưu bằng localStorage trong trình duyệt.

## Chạy local

```bash
npm install
npm run dev
# mở http://localhost:5173
```

Build thử trước khi deploy:

```bash
npm run build
npm run preview
```

## Deploy — chọn 1 trong 3 (miễn phí)

### Cách 1: Vercel (khuyên dùng, nhanh nhất)
1. Push folder này lên GitHub (tạo repo mới, upload hết file).
2. Vào vercel.com → Add New → Project → Import repo vừa push.
3. Framework: Vite, Build Command: `npm run build`, Output: `dist`. Bấm Deploy.
4. Nhận link dạng `https://pixel-stress-games.vercel.app` — gửi link này cho người test.

### Cách 2: Netlify
1. Push lên GitHub như trên.
2. netlify.com → Add new site → Import an existing project → chọn repo.
3. Build: `npm run build`, Publish directory: `dist`. Deploy.
4. File `netlify.toml` đã có sẵn để không bị 404 khi reload.

### Cách 3: GitHub Pages
1. Push lên GitHub.
2. Vào repo → Settings → Pages → Build and deployment → Source: GitHub Actions, hoặc dùng `npm run build` rồi push thư mục `dist` lên nhánh `gh-pages`.
3. Nếu deploy ở subpath `https://<user>.github.io/<repo>/` thì sửa `base: '/<repo>/'` trong `vite.config.ts` rồi build lại.

## Đã fix trong bản này
- Fix màn hình đen: xóa hết `GuideOverlay` (nguyên nhân crash khi mở lần đầu). App luôn render được trang chủ.
- 12 feedback: Thư Giãn rõ trong Game 3, chơi 1 tay, Tiền Giả xám + X đỏ, font scale theo vw, tốc độ Game 3 scale theo màn hình, nhắc nghỉ sau 3 phút, volume slider 0-100%, Đập Tự Do Game 1, gợi ý 1 dòng, hỗ trợ mù màu (icon + chữ), nút bấm min 72px, lưu phòng đang dở Game 1.
- Lưu điểm: localStorage, không cần đăng nhập, không cần server.

## Lấy feedback sau khi deploy

### Cách nhanh nhất (không cần code thêm)
1. Tạo Google Form 5 câu (link mẫu câu hỏi ở dưới).
2. Gửi kèm link game + link form cho người test.
3. Đọc kết quả trong Google Sheets của Form.

Câu hỏi gợi ý (copy vào Google Form):
1. Bạn chơi trên điện thoại hay máy tính? Màn hình bao nhiêu inch?
2. Mở game lên có bị màn hình đen / tối thui không? (Có / Không)
3. Game nào bạn thích nhất? Đập Phòng / Đập Thứ Đáng Ghét / Siêu Nhân?
4. Có chỗ nào khó hiểu, bấm không được, hoặc làm bạn bực mình không? (ghi rõ game + bước)
5. Bạn muốn thêm gì để xả stress hơn? (1 câu)

### Cách có nút Feedback trong game (nếu muốn thêm sau)
- Thêm Google Form link vào footer của App.tsx, hoặc dùng https://tally.so / https://forms.gle để tạo form miễn phí.
- Không cần backend: Form của Google / Tally tự lưu kết quả.

## Checklist trước khi gửi cho người test
- [ ] `npm run build` chạy không lỗi
- [ ] Mở link deploy lần đầu thấy: PIXEL XẢ STRESS + 3 card game
- [ ] Bấm Đập Phòng → đập được, bấm Đập Tự Do → 1 chạm vỡ
- [ ] Bấm Siêu Nhân → thấy nút BẮT ĐẦU BAY, bấm là bay được
- [ ] Tắt tab mở lại vẫn còn điểm (localStorage)

## Cấu trúc
```
pixel-stress-games-deploy/
  index.html
  package.json / vite.config.ts / tailwind.config.js
  src/App.tsx      <- toàn bộ 3 game
  src/index.css    <- pixel style, font, vw scale
  src/main.tsx
  vercel.json / netlify.toml
```


## Google Form that (da tao)
- Nguoi choi dien: https://docs.google.com/forms/d/1LRNmEzBSeyeOijxde0D3FwK7USGJllgzHwikpOr-Vek/viewform
- Quan ly / xem cau tra loi: https://docs.google.com/forms/d/1LRNmEzBSeyeOijxde0D3FwK7USGJllgzHwikpOr-Vek/edit
- De nhan mail khi co nguoi dien: mo link quan ly -> tab Responses -> ... -> Get email notifications for new responses.
