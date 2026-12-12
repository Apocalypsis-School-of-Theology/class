# Apocalypsis School of Theology — GitHub Pages package

This version is prepared for **GitHub Pages**. Every project file is placed directly in this one folder; there are no `assets`, `public`, or `netlify` subfolders.

## Files in this folder

- `index.html` — the complete website.
- `theology-classroom.jpg`, `theology-library.jpg`, `biblical-languages.jpg`, `ark-of-the-covenant.jpg`, `ancient-scrolls.jpg`, `computational-theology.jpg` — the six gallery images.
- `documents.json` — the Google Docs resources shown in the library and text-to-speech selector.
- `classroom.json` — the published classroom blackboard notes.
- `config.js` — the Google Apps Script reader endpoint setting.
- `google-docs-reader.gs` — source code for the Google Apps Script web app that reads the approved Google Docs.
- `.nojekyll` — tells GitHub Pages not to process files through Jekyll.

## 1. Put the files in your GitHub Pages repository

1. Download and extract this ZIP.
2. Open the extracted folder. You should see `index.html`, the six `.jpg` files, and the JSON/config files together at the same level.
3. Upload **all files from this folder** directly into the folder that GitHub Pages publishes. For the usual `main` branch / root setup, that means the repository root. Do not create a separate `assets` folder.
4. Commit the changes. GitHub Pages will publish the updated site.

In GitHub, check **Settings → Pages** and confirm the correct branch and publishing folder are selected.

## 2. Who is allowed to edit the website?

GitHub Pages is static hosting. It does not provide a private administrator login or server-side code for a custom admin panel. This version therefore uses GitHub's repository permissions as the administrator security boundary:

- Keep write/admin access limited to you and anyone you explicitly authorize.
- Visitors can view the public website but cannot directly change the published files.
- Update website content by editing the appropriate files in the GitHub repository and committing the change.
- To protect the live branch further, configure a branch protection rule or repository ruleset for the publishing branch.

**Do not add a GitHub personal access token, password, or other private key to `config.js` or `index.html`.** Anything placed in those files is public.

## 3. Publish classroom notes

Edit `classroom.json` in GitHub. Replace the value of `board` with the notes you want displayed. For line breaks, use `\n` inside the JSON string. Keep the JSON quotation marks and commas valid, then commit the change.

Example:

```json
{
  "board": "LECTURE 01: INTRODUCTION\n\nWrite the lesson notes here.\n\nKey principle: ..."
}
```

The public blackboard is read-only. Only someone with write access to the repository can change the published notes.

## 4. Add, remove, or rename Google Docs resources

Edit `documents.json`. Keep each item in this format:

```json
{
  "id": "GOOGLE_DOCUMENT_ID",
  "title": "The document title shown to students",
  "url": "https://docs.google.com/document/d/GOOGLE_DOCUMENT_ID/edit"
}
```

The document ID is the long value between `/d/` and `/edit` in its Google Docs URL. The resource links and text-to-speech selector are populated from this file.

For a document to be readable by the reader gateway, it must also be included in the `ALLOWED_DOCUMENT_IDS` list in `google-docs-reader.gs` (see below). Existing resources are already included.

## 5. Configure Google Docs text-to-speech

GitHub Pages cannot run server-side functions and browsers generally cannot read Google Docs page text directly because of cross-origin restrictions. The package therefore includes a small Google Apps Script gateway. It retrieves the text from approved documents and returns it to the browser; the browser's built-in speech voice reads that text aloud.

1. Open [Google Apps Script](https://script.google.com/) while signed into the Google account that can access the school's documents.
2. Create a new project.
3. Open `google-docs-reader.gs` from this folder, copy its contents, and paste them into the Apps Script editor (usually `Code.gs`).
4. Save the project.
5. Choose **Deploy → New deployment → Web app**.
6. Set **Execute as** to **Me**. Set **Who has access** to **Anyone**. Deploy and authorize the script when Google requests permission.
7. Copy the Web App URL ending in `/exec`.
8. Open `config.js` in this folder and replace `PASTE_YOUR_DEPLOYED_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL. Keep the URL inside the quotation marks.
9. Commit the updated `config.js` to GitHub Pages.

The web app is publicly callable, but it only returns documents whose IDs are listed in `ALLOWED_DOCUMENT_IDS`. The listed documents should contain material intended for public student access. Do not add private or confidential documents to this list.

### Adding a new Google Doc to the reader

When you add a new item to `documents.json`, also add its document ID to `ALLOWED_DOCUMENT_IDS` in `google-docs-reader.gs`. Save and create a **new Apps Script deployment version** (Manage deployments → Edit → New version → Deploy) so the gateway recognizes it.

Make sure the Google account deploying the script has access to each listed document. The script executes as that account.

## 6. Test the finished website

- Open the published GitHub Pages URL.
- Confirm that all six gallery photographs appear.
- Confirm that the links in the research resources section open the correct Google Docs.
- Select a study document, choose **Load lesson**, and confirm its text appears.
- Test **Read lesson**, pause, resume, stop, and the reading-speed selector.
- Confirm the classroom blackboard displays the text in `classroom.json` and cannot be edited by visitors.

If the TTS reader says it is not configured, verify that the URL in `config.js` is the deployed Apps Script Web App URL ending in `/exec`. If the Apps Script reader cannot open a document, check that the account that owns the Apps Script deployment can access that Google Doc and that its ID is included in the allowlist.

## Important distinction

The website's public page is static. Administrator-only publishing is enforced by GitHub repository write permissions, not by a login box inside the website. The Apps Script gateway is only for reading the approved documents; it does not edit the website or publish classroom changes.
