# RESEARCH.md — Phase 1: Foundation & Architecture

## Tech Stack Confirmation
- **Backend**: Spring Boot 3.4.3, Java 17, Maven.
  - Dependencies: Spring Web, Spring Data JPA, MySQL Driver, Spring Security, Lombok, Validation.
- **Frontend**: React 18.3.1 (Vite), Tailwind CSS.
  - Setup: `npm create vite@latest frontend -- --template react`

## Database Schema Proposal
1. **users**: id, username, password, full_name, email, role_id.
2. **roles**: id, name (ADMIN, OFFICER, LOCAL, USER).
3. **posts**: id, title, content, author_id, category_id, status (DRAFT, PUBLISHED), created_at.
4. **requests**: id, title, description, local_user_id, officer_id, status (PENDING, APPROVED, REJECTED, COMPLETED).

## Security Strategy
- Spring Security 6 with `SecurityFilterChain`.
- Stateless authentication using JWT.
- Role-based Access Control (RBAC).

## Initialization Plan
- Use `curl https://start.spring.io/starter.zip ...` or manual structure if network restricted.
- Initialize React in a `frontend` subdirectory.
