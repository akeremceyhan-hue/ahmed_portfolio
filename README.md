# Portfolio site

A one-page portfolio for internship and college applications. Free to host on Vercel.

**Where things are:**

| What | File |
| --- | --- |
| All the text on the site | `src/content/portfolio.yaml` |
| Project photos | `src/content/images/` |
| Résumé (optional) | `public/resume.pdf` |
| Site address and search-engine setting | `src/site.config.ts` |
| Colors | `src/styles/global.css` (change `--navy` and `--sky`) |

---

## Set up on Vercel (about 10 minutes)

1. **Create an empty repository** on GitHub, for example `portfolio`. Private is fine. Don't add a README.
2. **Upload these files:**

   ```bash
   cd portfolio
   git init -b main
   git add .
   git commit -m "Start portfolio"
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git push -u origin main
   ```

3. **Connect Vercel.** Sign in at vercel.com with the same GitHub account, choose **Add New > Project**, pick the repository and press **Deploy**. After about a minute the site is live at an address like `portfolio-abc123.vercel.app`.
4. In `src/site.config.ts`, set `url` to that address.

Every change pushed to GitHub (or saved with the pencil icon on github.com) goes live in about a minute.

---

## Fill it in from the portfolio document

Everything on the page comes from `src/content/portfolio.yaml`. Each part of the portfolio document has a matching place:

| In the portfolio document | In `portfolio.yaml` |
| --- | --- |
| Name and a one-line summary | `name`, `headline`, `intro` |
| School or team | `affiliation` |
| About me | `about` → `heading`, `paragraphs` |
| Skills | `about` → `skills` |
| Each project | one block under `projects` |
| Teams, clubs, jobs, research, volunteering | `experience` |
| Awards and results | `awards` |
| Email and profiles | `email`, `links`, `contact` |

Each project has:
- `title`, `status` (Finished, In progress...), `category` (type of project)
- `summary`: two or three sentences, including what he did himself
- `specs`: the facts box. Labels can be anything that fits: My role, Team, Tools, Weight, Drive, Result...
- `links` (optional): code, video, design files
- `image` and `imageAlt` (optional): the main photo, from `src/content/images/`
- `gallery` (optional): extra photos with captions, shown as a strip along the bottom of the card
- `story` (optional): the longer write-up, in sections of bullet points, behind a "Read the build story" button

**Three rules for editing the file:**

1. Keep the spaces at the start of each line exactly as they are.
2. If a piece of text contains `: ` or ` #` (like a team number), put it in quotes: `organization: "FTC Team #32785 Guided Motion"`. Without quotes, everything after ` #` disappears.
3. To add another project, role or award, copy a whole block (from its `- ` line down to the next `- `) and paste it underneath.

Sections with nothing in them (for example no awards) disappear automatically.

### Photos

Put photos in `src/content/images/` with simple names (`my-robot.jpg`), then in the project's block:

```yaml
image: ./images/my-robot.jpg
imageAlt: The robot on the workbench, seen from above
```

Phone photos are fine; the site shrinks them. Don't upload videos to GitHub: put them on YouTube (Unlisted is fine) and add the link under the project's `links`.

### Résumé

Upload a PDF named exactly `resume.pdf` to `public/`. Résumé buttons appear at the top of the page and in the contact section automatically.

### When it's ready

The site starts hidden from search engines so placeholder text doesn't show up in Google. When the real content is in, set `hideFromSearchEngines: false` in `src/site.config.ts`.

---

## If the site doesn't update

A red X next to the latest change on GitHub (or a failed deployment in Vercel) means the build stopped. Open the build log; the message names the field with the problem. Usually it's one of the three rules above, or a photo name that doesn't match the file exactly (`My-Robot.JPG` and `my-robot.jpg` are different).

## Moving it to his own accounts later

1. He creates a GitHub account (personal email, not school) and a Vercel account with **Continue with GitHub**. Vercel requires users to be at least 16.
2. In the repository's **Settings > General > Danger Zone**, choose **Transfer ownership** and enter his username. He has one day to accept the email.
3. He imports the repository in his Vercel account (**Add New > Project**), and you delete the old Vercel project.
4. Update `url` in `src/site.config.ts`. If you'll keep making changes too, make the repository public: on Vercel's free plan, changes to a private repository only go live when the account owner makes them.

## Preview on your computer (optional)

With Node.js 22 or newer: `npm install`, then `npm run dev`, then open http://localhost:4321.
