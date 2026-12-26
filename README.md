# 🌐 Rahul Kumar - Developer Portfolio

A sleek, responsive, and animated modern **Developer Portfolio** website built with **React**, **Vite**, and **Tailwind CSS**.

---

## 👨‍💻 About Me
- **Name:** Rahul Kumar
- **Role:** Full-Stack Developer & DevOps Enthusiast
- **Education:** B.Tech in Computer Science and Engineering (Data Science) | 2024 - 2028
- **Email:** [r26056824@gmail.com](mailto:r26056824@gmail.com)
- **GitHub:** [RahulKr2005](https://github.com/RahulKr2005)

---

## 🛠️ Tech Stack & Skills
- **Frontend:** React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Material UI
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, MySQL
- **Programming Languages:** C, C++, Java, Python
- **DevOps & Tools:** Git, GitHub, VS Code, Postman, Netlify, Vercel

---

## 🚀 Featured Projects
1. **Calculator App**
   - 🔗 [Live Demo](https://usecalculatorapp.netlify.app/)
2. **Task Manager**
   - 🔗 [Live Demo](https://addyourtaskapp.netlify.app/)
3. **Tic-Tac-Toe Game**
   - 🔗 [Live Demo](https://freetictacgame.netlify.app/)

---

## 💻 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/RahulKr2005/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env` and fill in your API keys:
```bash
cp .env.example .env
```
- **Email Delivery** (configure one):
  - **Resend:** Set `EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, and `EMAIL_FROM`
  - **SendGrid:** Set `EMAIL_PROVIDER=sendgrid`, `SENDGRID_API_KEY`, and `EMAIL_FROM`
  - **SMTP (Nodemailer):** Set `EMAIL_PROVIDER=smtp`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- **Email Verification API (optional, supplements built-in syntax + disposable + DNS MX checks):**
  - Set `EMAIL_VERIFICATION_PROVIDER` (`abstract`, `zerobounce`, or `kickbox`) and `EMAIL_VERIFICATION_API_KEY`
- **Cloudflare Turnstile (optional):**
  - Set `TURNSTILE_SECRET_KEY` and `VITE_TURNSTILE_SITE_KEY`

### 4. Start backend API & frontend dev server
Run the backend API server in one terminal and the Vite frontend in another:
```bash
npm run server
```
```bash
npm run dev
```

### 5. Run tests & build for production
```bash
npm test
npm run build
```

---

## 📬 Contact
Feel free to reach out directly via the portfolio contact form or drop an email at **r26056824@gmail.com**.
