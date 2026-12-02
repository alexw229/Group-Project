# ClimaFlo – Setup and Testing Guide

ClimaFlo is the climate and energy website we've been working on for our group project. You can use it to look up countries, explore climate data, compare results and read the news stories we've added. There's also a PDF newsletter that can either be emailed to an address you enter or downloaded directly.

I've put the setup steps and the main features in one place so someone else in the group can get the project running and test it without having to guess which commands to use.

**These instructions are for running ClimaFlo locally on Windows using VS Code.** You don't need Docker, a deployment folder or a separate startup file.

## 1. Before you start

You'll need:

- VS Code and a web browser (Chrome or Edge is fine).
- Node.js installed, which includes npm. The project specifies Node.js 22.22.2 or newer in the 22.x line, or 24.15.0 or newer.
- The ClimaFlo project folder, either downloaded from GitHub or extracted from the project ZIP.
- An internet connection for Gmail, external news links and any charts using the online Chart.js library.
- Your own Gmail account and Google app password **only if you're testing the email newsletter**.

Open a terminal in VS Code and check that Node.js is installed:

```powershell
node --version
npm.cmd --version
```

If both commands show version numbers, you're good to go. If `node` isn't recognised, install a compatible Node.js version and restart VS Code.

## 2. Open the right folder

1. Open VS Code and select **File > Open Folder**.
2. Choose **ClimaFlo**, not the folder above it.
3. In the Explorer, you should see `server.js`, `package.json`, `package-lock.json` and folders such as `HTML`, `CSS`, `js`, `server` and `database`.
4. Open **Terminal > New Terminal**. The path shown in the terminal should end with `ClimaFlo`.

The project doesn't need `node_modules` included in GitHub or the ZIP. npm installs that folder on your computer.

## 3. Install everything (first time only)

Run this in your VS Code terminal:

```powershell
npm.cmd ci
```

Let it finish before trying to start the website. This installs the packages the project needs, including Express for the server, Nodemailer for Gmail and PDFKit for creating the newsletter.

**You don't need to run this every time.** Usually it's just for the first setup, a fresh clone, or after you've removed `node_modules`. If you have the packages installed already, skip straight to starting ClimaFlo.

I'm using `npm.cmd` throughout because PowerShell sometimes blocks the normal `npm` command with the `npm.ps1` security message. Using `npm.cmd` gets around that without changing Windows security settings. If you're using Command Prompt instead, `npm ci` and `npm start` are fine.

## 4. Set up Gmail for the newsletter

**This part is needed only for sending emails.** The website and PDF download work without Gmail settings. Each person should use their own Gmail details rather than sharing someone else's password.

In the main `ClimaFlo` folder, create a file called `.env` if you haven't got one already. Put in the following settings, replacing the example values:

```dotenv
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=youraddress@gmail.com
SMTP_PASS=your16characterapppassword
SMTP_FROM=youraddress@gmail.com
PORT=3000
BIND_HOST=127.0.0.1
PUBLIC_URL=http://localhost:3000
```

`SMTP_USER` is the Gmail address **sending** the newsletter. It isn't the address entered by the visitor. `SMTP_PASS` is the **Google app password**, not the password you normally use to sign into Gmail.

To make an app password, sign in to the Google account you're using, set up two-step verification if needed, then go to <https://myaccount.google.com/apppasswords>. Create one for ClimaFlo and copy it into `.env` without spaces. Some Google accounts may not offer app passwords.

Save the file after making changes. If the server is already running, stop it and start it again so it picks up the updated settings.

**Keep `.env` private.** Don't commit it to GitHub, attach it to coursework or send it to the rest of the group. It's ignored by `.gitignore`, but still check what you've staged before committing. If an app password gets exposed, revoke it and create a new one.

There isn't an extra ClimaFlo unlock code. The old Gmail-vault setup was removed.

## 5. Start ClimaFlo

From the main project folder, run:

```powershell
npm.cmd start
```

That starts `server.js`. If the settings are correct, the terminal should show something like:

```text
ClimaFlo ready at http://localhost:3000.
Newsletter email and PDF download endpoints are running.
Gmail authentication verified.
```

The Gmail verification line might take a few seconds to appear. If it fails, the website might still open, but sending emails won't work until the Gmail issue is fixed.

**Main page:** http://localhost:3000/HTML/Mainpage.html

You can also open http://localhost:3000/ and it should redirect to the main page.

Keep the terminal open while you're using the site. To stop it, press **Ctrl + C** in that terminal.

**Don't use Go Live for testing the newsletter.** Live Server can display the front end but doesn't run our Node.js email and PDF features. Use the `localhost:3000` address above.

## 6. What you can do on ClimaFlo

Here's a rundown of the website so new testers know what they should be looking for.

### Home page and world map

The home page has the main navigation, country search, world map and news carousel.

- Move your mouse over a country to highlight it and show its details.
- Click a country to go to its information page.
- Use the **+** and **−** buttons to zoom the map. You can drag the map when zoomed in.
- Use the year slider below the map to show that year's country scores and selected impact colors. Years without a country score are shown as not available and are not highlighted.
- Keyboard users can focus countries on the map and press **Enter** to open them.

The map uses `assets/world.svg`, with most of the interaction in `js/map.js`. The background stays in place while the country shapes are zoomed.

### Country search and dropdown

Use the search box or the **Countries** dropdown in the navigation bar to find a country. Selecting a valid result opens its country information page. If the name isn't supported, the search should show a message rather than crash.

This is mainly handled by `js/search.js`, using the country list from `js/data.js`.

### Country information

The country page shows the country's flag, capital, region, population, emissions and energy figures where records are available.

There are also charts for CO₂ emissions, emissions per person, land-use CO₂, primary energy use and renewable energy share. You can choose different years in the emissions and energy sections. Some countries or years won't have all the information, so missing values should be shown as unavailable rather than treated as zero.

When a highlighted country is opened from a map impact filter, its filter information shows the rating and emissions per person for the year selected on the map.

The page is `HTML/countryinfo.html`. Its main scripts are `js/countryinfo.js`, `js/country-co2-chart.js` and `js/country-energy-chart.js`.

### Rankings

The Rankings page lists countries using the saved climate score and rating for the selected year. You can sort the results, filter by region or rating, and adjust the score range. Clicking a country takes you to its information page.

The ratings are based on the project's emissions-per-person ranking for each year. They're **project ratings**, not an official international climate index. The logic is in `js/ranking.js` and the data preparation code in `database/load-data.js`.

### Visual comparisons

The Comparisons page lets you choose up to **four different countries** and compare their climate and energy history in charts. It includes total CO₂ emissions, primary energy consumption and renewable energy share.

Start typing a country name and select one of the suggestions. If you choose the same country twice or type a name that isn't recognised, the page should tell you there's a problem.

The page uses `HTML/VisualComparisions.html` and `js/VisualComparisons.js` (the file spelling is the one used in the project).

### News page and homepage carousel

The News page holds the article cards and links to the original publishers. The homepage carousel reads those cards from `HTML/newspage.html` and displays the same stories, so the carousel and News page stay linked.

The carousel can move between stories, pause and automatically refresh its source while the page is open. `js/newsbar.js` handles this.

**Worth knowing:** This is **not a live news API**. The News page currently contains selected, sourced stories in the HTML file. If the team updates those stories, the carousel picks up the revised page. The PDF newsletter reads from the same News page too.

### About Us

The About page gives information about the project. You can get to it using the navigation bar. Its page and script are `HTML/Aboutus.html` and `js/aboutus.js`.

### Accessibility options

Use the **Accessibility** control in the website header to change text size, choose a more readable font or switch colour palettes. These options are useful when testing keyboard access, readability and colour-vision accessibility.

The settings are handled in `js/a11y.js` and `CSS/a11y.css`. The website can remember your display choices in your browser, so try resetting them if the page looks different from the default design.

### Contact Us and the PDF newsletter

The **Contact Us** link opens a popup with the project's contact details and the newsletter options. There are two ways to get the newsletter:

**Email my newsletter**

1. Enter an email address you can check.
2. Choose a country.
3. Tick the checkbox to agree to the one-off email.
4. Click **Email my newsletter**.
5. Check the confirmation message, then the receiving inbox (including Spam/Junk).

ClimaFlo generates the PDF and asks Gmail to send it **from the account in `.env` to the email address entered in the form**. The email should have `ClimaFlo-newsletter.pdf` attached.

**Download PDF instead**

1. Choose a country.
2. Click **Download PDF instead**.
3. Open `ClimaFlo-newsletter.pdf` from your Downloads folder.

You don't need to enter an email address for the download option.

The PDF includes country details, emissions and energy information, charts, stories from the News page and a climate spotlight section. The PDF uses built-in fonts unless the original fonts are available locally. To restore the original PDF fonts from your Git history, run `git restore --source=origin/denver-testing --worktree -- server/fonts` from your existing Git repository. It's generated when requested, using the information saved in the project.

**A couple of things to know:**

- This is a **one-off email**, not a monthly subscription service.
- The form clears the email input after a successful request and displays `xxxxxx`. That masks it on screen; it isn't encryption.
- The project doesn't maintain a saved mailing list. The email service still processes the recipient's address to deliver the message.
- There's a limit of **one successful email request per minute per IP address**. Wait a minute between repeat email tests.
- `Gmail authentication verified` means the account logged in successfully. It doesn't prove a particular email arrived — always check the receiving inbox.

The PDF includes a Global Emissions Impact section for the latest map rating year, the selected country score and a breakdown of rated country records. It uses the same four categories as the map; missing ratings remain unavailable. The impact briefing also compares CO2 per person with the median of rated countries that have measurements for that same year (each country has equal weight; this is not a global population-weighted average).

The form is in `js/contact-popup.js`, email sending and download routes are in `server.js`, and PDF creation is in `server/newsletter.js`.

## 7. Where the data comes from

You **don't need to start MySQL or XAMPP just to open and test ClimaFlo**. Most of the website reads climate information from `js/climate-data.js`, which is a saved snapshot of the project's database data. `js/data.js` provides the country and history functions used across the pages.

If the group needs to rebuild the database or update that snapshot, the relevant files are in the `database` folder:

- `database/clean/` – cleaned CSV files used to load the database.
- `database/schema.sql` – table definitions.
- `database/setup.js` – sets up the local MySQL database.
- `database/load-data.js` – loads the CSV records and calculates climate ratings.
- `database/export-snapshot.js` – writes a fresh `js/climate-data.js` for the website to use.

**Only do the next part if you're actually updating the data.** The database scripts expect a local MySQL instance with the XAMPP default `root` account and no password. They may need adjusting if your MySQL setup is different.

With MySQL running, the commands are:

```powershell
npm.cmd run setup
npm.cmd run load
npm.cmd run export
```

**Warning:** `npm.cmd run setup` drops the existing project tables and rebuilds them. Don't run it on a database containing anything you need to keep. The normal website tests do **not** need these commands.

## 8. What to test

This is a basic checklist for whoever is doing the testing. I'd record the result and take a screenshot if something goes wrong, rather than just assuming everything passed because the page opened.

| Area | What to check | What should happen |
| --- | --- | --- |
| Starting the site | Run `npm.cmd start` and open localhost | Main page loads without a connection error. |
| Navigation | Go between Home, About, News, Rankings and Comparisons | Each page loads through the menu. |
| World map | Hover, click, zoom and drag | Country details appear; click opens the correct page; zoom controls work. |
| Keyboard access | Tab through controls and use Enter on a country | Controls can be reached and used without a mouse. |
| Country search | Search for a valid country | Correct country page opens. |
| Invalid search | Enter something unsupported | A helpful message appears; site doesn't crash. |
| Country information | Change emissions and energy years | Year-specific figures update where records exist; the history charts remain available. |
| Rankings | Change year, sort and apply filters | Results update correctly. |
| Comparisons | Select two to four countries | Charts show the chosen countries; duplicates are handled. |
| News | Open News and use homepage carousel | Stories match the News page; carousel controls work. |
| Accessibility | Change text, font and palette | Site responds and stays readable. |
| Contact popup | Open and close Contact Us | Popup opens, closes and returns focus sensibly. |
| PDF download | Select a country and download | PDF opens and shows the chosen country. |
| Email newsletter | Enter valid address, country and consent | Gmail accepts email and PDF arrives in inbox. |
| Invalid email / no consent | Try to submit incomplete details | Form prevents the request. |
| Screen sizes | Try desktop and a narrow/mobile view | Navigation, content and forms remain usable. |

These are **manual test steps**, not a claim that every feature has passed. If something fails, record the actual result for the test log.

## 9. Common problems

**`npm.ps1 cannot be loaded`**  
You're using PowerShell and it's blocking the npm script. Use `npm.cmd ci` or `npm.cmd start` instead. There's no need to change Windows security settings.

**`Cannot find module...`**  
Make sure you're in `ClimaFlo` and run `npm.cmd ci` again. The required packages might be missing.

**`localhost refused to connect`**  
The Node.js server probably isn't running. Start it using `npm.cmd start`, leave that terminal open and use `http://localhost:3000/HTML/Mainpage.html`. Don't use Go Live for the newsletter.

**`Port 3000 is busy` or `EADDRINUSE`**  
Another program or old ClimaFlo server is using the same port. Stop the old process before starting it again.

**`Gmail verification failed` / `EAUTH` / `535`**  
Gmail rejected the login. Check the Gmail address in `SMTP_USER`, create a fresh Google app password, update `SMTP_PASS`, save `.env` and restart ClimaFlo. Don't use your normal Gmail password.

**`ETIMEDOUT` or `ECONNECTION`**  
The SMTP connection timed out or failed. Check your internet connection and whether Gmail's ports are reachable:

```powershell
Test-NetConnection smtp.gmail.com -Port 465
Test-NetConnection smtp.gmail.com -Port 587
```

A successful port check only proves the TCP connection works. It doesn't verify the Gmail login.

**Newsletter says it couldn't send**  
Check the VS Code terminal for the SMTP error code. Don't share your `.env` or app password when reporting the issue.

**Gmail is verified but the newsletter hasn't arrived**  
Try your own address, check Spam/Junk, give it a little time, and look for a sending error in the terminal. The verification message only checks the Gmail connection, not delivery to a particular inbox.

**PDF download fails / “file wasn't available on site”**  
Check the Node.js terminal is still running and that you've opened the website through `localhost:3000`. Try again after reloading the page.

**The newsletter asks you to wait a minute**  
That's the email rate limit. Leave at least 60 seconds between successful requests from the same computer.

## 10. The live site on Vercel

ClimaFlo is also deployed on Vercel. You don't need any of this to run it locally.

- **Pages:** Vercel only serves static files from a `public/` folder and ignores `express.static`. `npm run build` (`scripts/build-public.js`) copies `HTML`, `CSS`, `js`, `assets` and `images` into `public/`. Keep editing the normal folders, but **after any change to them, run `npm run build` and commit `public/` as well**. Vercel picks its static files from the repo before the build runs, so changes that aren't in the committed `public/` won't appear on the live site.
- **Who pushes:** the Vercel project is on the free Hobby plan, which blocks deployments of commits from people who aren't on the Vercel account while the GitHub repo is private. Either Alex makes the final push to `main`, or the repo is public.
- **Newsletter:** Vercel imports `server.js` and serves the app it exports. `npm start` still works locally the same as before.
- **Email settings:** there's no `.env` on Vercel. Add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `SMTP_FROM` in the Vercel project under **Settings > Environment Variables**, then redeploy. Without them the PDF download still works, but email shows as unavailable.
- **Login page:** if a teammate gets a Vercel login page, that's Deployment Protection in the Vercel project settings, not a bug.
- **Email rate limit:** on Vercel the one-email-per-minute limit is kept in memory per server instance, so it's weaker than when running locally.

## 11. Saving changes to GitHub

Check which branch you're on and what's changed:

```powershell
git branch --show-current
git status
```

Keep changes local until you have tested the restored features and agreed which branch to push.

Before adding **other** project files, check that `.env`, Gmail app passwords and other private settings aren't being committed. `node_modules` should also stay out of GitHub. Pushing to your own branch doesn't merge anything into the group's `main` branch.

---

## Quick version if you've already set everything up

1. Open `ClimaFlo` in VS Code.
2. Run `npm.cmd start` in the terminal.
3. Wait for `ClimaFlo ready` and, if you're emailing, `Gmail authentication verified`.
4. Open **http://localhost:3000/HTML/Mainpage.html**.
5. Test the website, download the newsletter or send it to your own email.
6. Keep the terminal running until you're finished.

You only need `npm.cmd ci` again if the dependencies aren't installed or need reinstalling.

## Contribution acknowledgement

Denver Hepburn contribution comments identify work developed, adapted or maintained with AI assistance. Shared sections also contain other group members' contributions. These comments are not a claim of sole authorship.
