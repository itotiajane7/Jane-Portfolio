JANE WANJIKU ITOTIA — TYPESCRIPT PORTFOLIO

PROJECT FILES
- index.html: website structure
- style.css: dark purple responsive styling
- src/script.ts: editable TypeScript source code
- dist/script.js: compiled JavaScript loaded by the browser
- tsconfig.json: TypeScript compiler settings
- package.json: project scripts and TypeScript dependency
- assets/profile.jpg: add your own profile photo here

OPEN AND RUN IN VS CODE
1. Extract jane-portfolio-typescript.zip.
2. Open VS Code > File > Open Folder, then select the extracted folder.
3. Install Node.js (LTS) from https://nodejs.org/ if it is not already installed.
4. In VS Code, choose Terminal > New Terminal.
5. Run: npm install
6. Run: npm run build
7. Install the Live Server extension in VS Code if needed.
8. Right-click index.html and choose Open with Live Server.

WHEN YOU EDIT TYPESCRIPT
- Make changes in src/script.ts, not dist/script.js.
- Run npm run build after editing to regenerate dist/script.js.
- To compile automatically whenever you save the TypeScript file, run npm run watch
  in a terminal and leave that terminal open.
- Keep Live Server running in another terminal/window to preview the site.

ADD YOUR PROFILE PHOTO
1. Copy a clear professional photo into the assets folder.
2. Rename it exactly profile.jpg.
3. Refresh the browser. The initials placeholder will disappear when the image loads.

BEFORE PUBLISHING
- Confirm your experience titles, dates and responsibilities.
- Check your email, phone, LinkedIn and GitHub details.
- Add genuine project repository/demo links and certificates.
- Keep only skills and claims you can confidently discuss.

PUBLISHING
For GitHub Pages, upload index.html, style.css, dist/script.js and assets/.
You do not need to upload node_modules. The TypeScript source and configuration can
also be included in the repository to show how the project is maintained.
The browser loads the compiled dist/script.js file, not src/script.ts.

NOTE
The contact email link opens the visitor's email application. A backend service would
be needed to collect messages directly on the website.
