# xoisr3.github.io — Trang hub bio (React + Vite)
Style MongoDB xanh lá nền trắng: primary #00ED64, xanh đậm #00684A cho link/CTA, accent #001E2B, surface #F5F7FA, card nổi bật #E8FDF0, heading Noto Serif, body Be Vietnam Pro (đều hỗ trợ tiếng Việt).
## Chạy local
npm install && npm run dev
## Build
npm run build   # ra thư mục dist/, base './' hợp GitHub Pages
## Deploy GitHub Pages
Cách 1 (khuyến nghị): push source lên repo public `xoisr3.github.io`, vào Settings → Pages → Source: GitHub Actions. Workflow `.github/workflows/deploy.yml` tự build + deploy mỗi lần push main.
Cách 2: `npm run build` rồi đẩy nội dung `dist/` lên branch `gh-pages`, Settings → Pages chọn branch đó.
Site live tại https://xoisr3.github.io (chờ vài phút sau deploy đầu), rồi gắn link này vào bio TikTok.
## Gắn link card chủ đề
Sửa `src/data.js`: điền `href` cho card (ví dụ repo tài liệu DSA) là card tự thành link; để trống thì hiện "Sắp ra". Avatar TikTok lưu local ở `public/avatar.jpg`.
