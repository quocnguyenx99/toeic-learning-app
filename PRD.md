📘 PRODUCT REQUIREMENTS DOCUMENT (PRD)

Project: Personal TOEIC Learning Web App
Target Agent: Antigravity
Deployment: Vercel
Owner: Single user (personal use)

1. Product Goal

Xây dựng một website học TOEIC cá nhân giúp:

Học và ôn luyện từ vựng, collocation

Luyện TOEIC Part 5 & Part 6

Áp dụng Active Recall

Học theo cách:

Vui vẻ

Dễ nhớ

Tinh nghịch

Có thể học ở bất kỳ đâu

App không phục vụ nhiều user, không cần auth phức tạp, tối ưu cho 1 người dùng duy nhất.

2. Tech Stack (BẮT BUỘC)

Antigravity PHẢI sử dụng đúng stack sau:

Frontend: Next.js (App Router)

Styling: TailwindCSS

Storage / Data Source: Google Drive

Google Docs

Google Sheets (Excel)

AI Engine: Gemini Flash 2.5 (free tier)

Deploy: Vercel

3. UI / UX Style (BẮT BUỘC TUÂN THỦ)
   Style Name: Kawaii + Minimal

Nguyên tắc:

Cute nhưng không trẻ con

Minimal, rõ ràng, dễ dùng lâu dài

Gợi cảm giác:

Thoải mái

Muốn học tiếp

Không áp lực

UI Rules:

Background: trắng kem / pastel nhạt

Card:

Bo góc lớn

Phẳng hoặc gradient nhẹ

Button:

Dạng pill / gummy

Hover có bounce nhẹ

Animation:

200–300ms

Easing overshoot nhẹ

Icon:

Đơn giản

Biểu cảm

Error state:

Nhẹ nhàng

Không gây stress

4. Data Architecture – Google Drive (CORE LOGIC)
   4.1 Folder Structure (BẮT BUỘC)

Mỗi bài học = 1 folder, ví dụ:

Lesson_1/
├── vocabulary.xlsx
├── voca.docs
├── collocations.xlsx
├── mcq_part56.xlsx
├── quiz_6_minutes.xlsx

4.2 Sync Rule

App có nút “Sync Lesson”

Khi click:

Quét Google Drive

Đọc toàn bộ file trong folder bài học

Load dữ liệu vào app ngay lập tức

Không cache phức tạp

Không chỉnh sửa dữ liệu gốc trên Drive (read-only)

5. Modules & Features
   MODULE 1 – Vocabulary Learning (Excel)

Input:

vocabulary.xlsx

Functionality:

Hiển thị danh sách từ vựng

Có thể:

Che nghĩa → đoán

Che từ → điền

Áp dụng Active Recall

MODULE 2 – Reading + Vocabulary + Fill Blank

Input:

voca.docs

Functionality:

Đọc đoạn văn (Anh – Việt xen kẽ)

Hiển thị từ mới liên quan

Quiz nhỏ:

Đoạn văn tương tự

Điền từ khuyết

MODULE 3 – Vocabulary + Meaning + Collocation

Input:

collocations.xlsx

Functionality:

Học theo:

Từ vựng

Nghĩa

Collocation

Quiz:

MCQ

Điền khuyết

Che ô

MODULE 4 – TOEIC Part 5 & Part 6

Input:

mcq_part56.xlsx

Functionality:

Tạo quiz dạng MCQ

Sau khi chọn đáp án:

Gửi câu hỏi + đáp án user chọn → Gemini Flash 2.5

Gemini:

Chấm đúng/sai

Giải thích ngữ pháp dễ hiểu

MODULE 5 – Quick Quiz (6 Minutes)

Input:

quiz_6_minutes.xlsx

Functionality:

Quiz nhanh:

6 câu

6 phút

Countdown timer

Feedback ngay sau mỗi câu hoặc cuối bài

6. AI Integration – Gemini Flash 2.5

Gemini dùng cho:

Kiểm tra đáp án

Giải thích:

Ngữ pháp

Logic chọn đáp án

Giải thích ngắn gọn – dễ hiểu – không học thuật

Rule:

Không dùng Gemini để tạo nội dung mới

Chỉ:

Chấm

Giải thích

7. Project Structure (Next.js – Gợi ý cho Agent)
   app/
   ├── page.tsx
   ├── lessons/
   │ └── [lessonId]/
   │ ├── vocabulary/
   │ ├── reading/
   │ ├── collocations/
   │ ├── part56/
   │ └── quick-quiz/
   ├── api/
   │ ├── drive/
   │ │ └── sync/route.ts
   │ └── gemini/
   │ └── explain/route.ts
   lib/
   ├── googleDrive.ts
   ├── gemini.ts
   components/
   styles/

8. Non-Goals (KHÔNG LÀM)

❌ Multi-user system

❌ Authentication phức tạp

❌ CMS

❌ Backend database

❌ Admin panel

9. Deployment

Build & deploy trên Vercel

Sử dụng .env cho:

Google API

Gemini API key

10. ⚠️ PHẦN HƯỚNG DẪN BỔ SUNG SAU KHI AGENT CODE XONG

(BẮT BUỘC HIỂN THỊ CHO USER)

Sau khi Antigravity hoàn thành project, PHẢI hướng dẫn user các bước sau để Google Drive API chạy được:

A. Google Cloud Setup

Tạo Google Cloud Project

Enable:

Google Drive API

Google Docs API

Google Sheets API

Tạo Service Account

Download credentials.json

B. Google Drive Permission

Share các folder Lesson_x cho email Service Account

Quyền: Viewer

C. Environment Variables
GOOGLE_CLIENT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_PROJECT_ID=
GEMINI_API_KEY=

D. Vercel Setup

Upload env variables

Redeploy

11. Definition of Done (DoD)

Antigravity hoàn thành khi:

App chạy được local & Vercel

Sync Google Drive thành công

Các module hoạt động đúng

Gemini giải thích được đáp án

UI đúng style Kawaii Minimal

Có hướng dẫn Google Drive API rõ ràng
