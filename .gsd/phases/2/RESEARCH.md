# RESEARCH.md — Phase 2: Core Features - News & CMS

## UI Style Analysis (Target: qdnd.vn)
- **Color Palette**: 
  - Primary: #C4122E (Deep Red) - For headers, accents.
  - Secondary: #FFD700 (Gold) - For text highlights.
  - Background: #FFFFFF (White) / #F4F4F4 (Light Grey).
- **Typography**: Sans-serif (Inter/Roboto) for body, Serif for news titles to give a traditional "newspaper" feel.
- **Layout**: 
  - Top Bar: Date, Login, Socials.
  - Main Nav: Categories (Chính trị, Quân sự, Dân vận...).
  - Home: Hero news (1 big, 2 small), Category blocks below.

## API Endpoints (Backend)
- `GET /api/posts`: Public news listing (with pagination).
- `GET /api/posts/{id}`: News details.
- `POST /api/posts`: Create news (OFFICER/ADMIN only).
- `PUT /api/posts/{id}`: Edit news.
- `DELETE /api/posts/{id}`: Delete news.
- `GET /api/categories`: List categories.

## Frontend Components
- `Layout`: Shared wrapper with Header/Footer.
- `NewsCard`: Reusable component for displaying news snippets.
- `AdminSidebar`: For the Officer/Admin dashboard.
- `RichTextEditor`: For content creation (e.g., Quill or React-Quill).
