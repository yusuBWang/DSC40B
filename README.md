# DSC 40B, Winter 2027 — course website

This repository is a simple GitHub Pages site. It uses GitHub Pages' built-in Jekyll rendering; no custom automation, scheduled release, local installation, or server is needed.

## Publish the site (once)

1. Go to https://github.com/new and create a **public** repository named `dsc40b-wi27`. Leave "Add a README", .gitignore and license unchecked for an empty repository.
2. Extract the downloaded ZIP. Open the extracted `dsc40b-wi27` folder. On the empty repository's page click **uploading an existing file**. Drag **all contents of that folder** (including the folders with leading underscores) into the upload area. Do NOT upload the ZIP or drag the enclosing folder. The repository root must contain `index.html`, `_config.yml`, and the other top-level files and folders.
3. Commit changes to the main branch.
4. In the repository go to **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, choose **main** and **/(root)**, then click Save. Wait for the published URL to appear. The URL typically looks like `https://YOUR-USERNAME.github.io/dsc40b-wi27/`.
5. Open the URL, check that Home, Syllabus and Practice all load, and try a practice answer. Confirm all course links and announcements before sharing the website with students.

If the browser upload skips nested files or folders, upload those folders individually using the repository page's **Add file → Upload files**. Check that the directory names were preserved. Refer to https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.

## Post a lecture (upload only)

Open the `lectures/` folder on GitHub, click **Add file → Upload files**, drag in the material, and click **Commit changes**. Use a two-digit lecture-number prefix followed by a hyphen.

Examples:

- `01-slides.pdf`
- `01-annotated.pdf`
- `01-slides.pptx`
- `02-slides.pdf`

The website will discover these files and display them next to the correct lecture after the next Pages build (usually a short wait). Extra PDF/PPT/PPTX uploads whose prefix does not match a lecture appear under "Additional lecture materials." To change the tentative topic order or add a lecture, edit `_data/lectures.yml`.

## Post a homework assignment

Upload the assignment file into `homework/`, e.g. `01-homework.pdf`. PDF, PPT/PPTX, ZIP, IPYNB and PY files will be listed. No link insertion is required.

Optionally, edit `_data/homework.yml` to specify its title and deadline. Add another entry like:

```yaml
- number: "02"
  title: Homework 2
  due: January 19, 11:59 PM
```

This is only an example, not an actual due date. Files that don't match a configured row are listed under Additional assignments and files.

## Edit text

Open the file in GitHub and click the pencil icon. Make changes, preview if available, and commit.

| What | File |
| --- | --- |
| Quarter, meeting times, links to Campuswire, Gradescope, Canvas | `_data/course.yml` |
| Announcements | `_includes/announcements.md` |
| TA/tutor list, office hours, discussions | `_includes/staff.md` |
| Lecture topics/order | `_data/lectures.yml` |
| Homework titles and deadlines | `_data/homework.yml` |
| Policies and grading | `syllabus.md` |
| Practice questions | `practice/problems.json` |

The practice bank contains original exercises and worked solutions. Students can filter by topic, check selected answers, write optional free responses and reveal solutions. It does not send or store student answers on a server. The site also links to the prior instructor's public interactive problems, attributed to Justin Eldridge. Those problems are not copied into this repository.

To add a problem, copy an existing object in `practice/problems.json`, use a unique ID and existing topic ID, then update the text. For choice questions, `correct` is an array of zero-based choice indexes (one index for single choice; more than one for multiple choice). For open questions, omit both `choices` and `correct`. Do not add private or graded exam questions: the questions and solutions are publicly accessible.

## Important before releasing

- The syllabus is explicitly a draft. Confirm all grading, AI, collaboration, exam and late policies. The tentative lecture sequence is a starting point, not a confirmed calendar.
- Replace blank service URLs and meeting-time placeholders with Winter 2027 information. Do not reuse previous course enrollment links.
- A public repository and the Pages site expose the files you upload; the Git history can retain previous versions. Upload only materials ready for public release. Do not upload student data, credentials, unreleased graded solutions or private course content.
- GitHub browser uploads are limited to 25 MiB per file. For larger slides, link a suitably shared Drive file or upload through a local Git client within GitHub's applicable file limits.
- When editing YAML, preserve indentation and quotes around lecture numbers.

## Technical structure

- `index.html`, `syllabus.md`, `practice.html`: the three pages.
- `_layouts/default.html`: common header, navigation, and footer.
- `assets/site.css`: responsive style.
- `assets/practice.js` and `practice/problems.json`: interactive exercises.
- `_data/` and `_includes/`: editable contents.
- `lectures/`, `homework/`: manually released files.

The upload instructions assume GitHub's standard Pages branch deployment with the repository at the project-site URL. All navigation and file links are relative to the repository root.
