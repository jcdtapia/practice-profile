# Portfolio

My personal portfolio, built with Next.js, Tailwind CSS, and shadcn/ui.
See [PLAN.md](PLAN.md) for what's in it and [DESIGN.md](DESIGN.md) for the visual rules.

## Run it on your computer

```bash
npm install      # first time only: downloads the libraries
npm run dev      # starts the site at http://localhost:3000
```

Other commands:

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `npm run build`  | Builds the production site and checks for errors |
| `npm run lint`   | Finds common mistakes in the code                |
| `npm run format` | Auto-formats all files with Prettier             |

## Change the content

All text lives in `src/content/`. Edit a file, save, and the browser updates.

| File            | What's in it                                              |
| --------------- | --------------------------------------------------------- |
| `profile.ts`    | Name, role, intro, about text, email, social links, photo |
| `skills.ts`     | Skill groups shown in the About section                   |
| `experience.ts` | Jobs and education (newest first)                         |
| `projects.ts`   | Projects and their detail pages                           |

- **Photo:** put it at `public/images/profile.webp` and set `photo: "/images/profile.webp"` in `profile.ts`.
- **Project images:** put 16:9 screenshots (e.g. 1600×900 `.webp`) in `public/images/projects/` and update `image` in `projects.ts`.
- **Resume:** replace `public/resume.pdf` with your own.
- **Colors:** change the `:root` and `.dark` blocks at the top of `src/app/globals.css`.

## Contact form setup

Messages are sent through your Gmail account with Nodemailer.

1. Turn on **2-Step Verification** for your Google account.
2. Create an **app password**: Google Account → Security → App passwords. Copy the 16 letters.
3. In `.env.local`, set `SMTP_USER` to your Gmail address and `SMTP_PASS` to the app password (see `.env.example`).
4. Restart `npm run dev` and send yourself a test message.

Messages arrive from your own Gmail address. Press **Reply** to answer the visitor directly; their address is set as Reply-To.

Never use your normal Gmail password, and never commit `.env.local`. If the app password leaks, delete it in your Google Account and make a new one.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Under **Environment Variables**, add the same values as in `.env.local` (at least `SMTP_USER` and `SMTP_PASS`).
4. Click **Deploy**. Every push to GitHub redeploys the site.
5. In the project's **Analytics** tab, turn on Web Analytics to see visitor counts.
