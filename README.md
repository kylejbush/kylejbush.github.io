# Kyle J. Bush — Engineering Portfolio

Public website: https://kylejbush.github.io

A lightweight Jekyll portfolio. Routine edits use Markdown or the personal-information file; no HTML, CSS, JavaScript, or command line is needed.

## Review this redesign before publishing
The redesign is on `portfolio-redesign`. The live publishing source is `master`, repository root (confirmed from the Pages build logs). Do not change the Pages source to the redesign branch.

The original site is preserved in Git history at commit `d9b6695047e49491b9491e9aba5e37f59f634752` and remains on master until this pull request is approved and merged. Existing theme files remain in the repository but are not used by the new layouts. Obsolete upstream-theme Actions workflows are removed. Theme documentation and demos are excluded from the new build.

1. Open the pull request and review **Files changed**.
2. Open **Checks** and the **Portfolio checks** workflow. A green check means the automated checks passed, not that a human has visually approved the design.
3. Open the corresponding run under **Actions**. Download **portfolio-review** from the Artifacts section. Unzip it and open the PNG screenshots in `screenshots/` to review every page at desktop and mobile sizes. The artifact also includes the rendered `_site/` folder.
4. GitHub does not automatically host a live preview of a branch with this setup. GitHub's Markdown preview displays project prose, not the complete website.
5. Approve and merge the pull request only when satisfied. This updates master and triggers the existing GitHub Pages deployment.
6. Check **Actions → pages build and deployment**. Once successful, visit the public URL and refresh.

The check workflow does not deploy and has read-only repository permissions. If checks do not start, check whether Actions is disabled for the fork under the repository's Actions tab. Do not merge an untested redesign.

## Files you normally edit

| Task | File or folder |
| --- | --- |
| Name, email, biography, education, graduation, experience, skills, LinkedIn | `_data/profile.yml` |
| Project text and metadata | `_projects/*.md` |
| New project template | `templates/project.md` (not published) |
| Headshot | `assets/images/headshot.webp` |
| Resume | `assets/documents/resume.pdf` |
| Project images | `assets/images/project-name/` |
| Reports | `assets/documents/project-name/` |

Use filenames with lowercase letters and hyphens. Paths and capitalization must match exactly. Upload public-facing materials only: everything committed to this public repository can be read even if a layout hides its link.

## Make an ordinary change in GitHub
1. Open this repository and select the branch you intend to edit using the branch selector.
2. Open the file and select the pencil (**Edit this file**).
3. Edit the text. Keep YAML indentation and the opening/closing `---` lines intact.
4. Select **Commit changes**. Prefer **Create a new branch for this commit and start a pull request**.
5. Write a short explanation and create the pull request.
6. Review the checks and screenshots, then merge when ready. Changes on master publish automatically.

During initial review, make changes on the existing redesign branch so they appear in the same pull request.

## Add a project
1. Open `templates/project.md`, choose **Code** or **Raw**, and copy its entire contents.
2. Open `_projects` and select **Add file → Create new file**.
3. Name it, for example, `propulsion-test.md`. The filename produces `/projects/propulsion-test/`.
4. Paste the template, then replace every example field and the body text.
5. Give `order` a number. Lower numbers appear first; use 10, 20, 30 to leave room between projects.
6. Commit through a review branch. The project page and portfolio card appear automatically.
7. Upload relevant assets and add their paths as shown below.

Keep stable filenames after publishing because changing one changes its URL. Remove headings you do not need. The template is excluded from the website, so it never appears as a project.

## Edit project content and status
Open its file under `_projects`. The block between `---` lines controls the card and page metadata. The Markdown below it is the technical content.

```yaml
title: "Propulsion Test Fixture"
description: "Design and evaluation of a test fixture."
period: "Spring 2027"
status: "Ongoing"
role: "Your actual role"
organization: "Your organization"
order: 80
disciplines: ["Propulsion", "Testing"]
tools: ["MATLAB", "Fusion 360"]
```

Use `## Heading` for sections, `- Text` for bullets, and `**text**` for emphasis. Distinguish requirements, modeled predictions, measured results, and team contributions.

## Upload images and add a cover
1. Open `assets/images`. For a project subfolder, use **Add file → Create new file** and name it `hercules/.gitkeep`, then commit. Open the new folder.
2. Select **Add file → Upload files**, drag in the images, and commit.
3. In the project's Markdown metadata, set:

```yaml
cover: "/assets/images/hercules/trajectory.png"
cover_alt: "Describe the actual trajectory figure, including its important visual content."
cover_caption: "Describe the model, reference frame, and relevant limitations."
```

Use the real content of the image for alternative text. Covers are contained without cropping on both cards and project pages, preserving technical plots and portrait robot photographs. Upload web-sized images where practical; preserve adequate resolution for technical labels.

## Add multiple figures or photographs
Replace `gallery: []` with this structure, adjusting the actual filenames and descriptions:

```yaml
gallery:
  - path: "/assets/images/hercules/trajectory.png"
    alt: "Describe the actual trajectory plot."
    caption: "Explain what is shown and the model assumptions."
  - path: "/assets/images/hercules/arrival.png"
    alt: "Describe the actual arrival plot."
    caption: "Explain the arrival geometry."
```

Use two spaces before each hyphen and four before the related fields. Each image opens at its original size when selected. Captions and alternative text are editable without changing layouts. Gallery entries with nonexistent paths are hidden.

## Upload reports and supporting documents
Create a folder under `assets/documents` using the same browser steps. Upload an approved public PDF, then replace `documents: []`:

```yaml
documents:
  - title: "Mission Design Report (PDF)"
    path: "/assets/documents/hercules/mission-report.pdf"
  - title: "Trajectory Analysis Appendix (PDF)"
    path: "/assets/documents/hercules/appendix.pdf"
```

The page shows **View** and **Download** links for each uploaded file. Browsers may open or download PDFs according to the visitor's settings. Change `title` to rename a document's displayed label. Documents are not embedded in an inaccessible iframe. A missing path produces no public link.

## Replace or add your headshot
Upload the approved image as `assets/images/headshot.webp`. Once it exists, the home layout automatically replaces the neutral engineering-focus panel with the image. Upload another file with the same name to replace it. Use a real WebP; changing an extension does not convert an image. To use a different filename or format, edit `headshot` in `_data/profile.yml`.

## Upload or replace the resume
The public resume lives permanently at `assets/documents/resume.pdf`.

1. Save the new public-facing PDF on your computer with the exact filename `resume.pdf`.
2. In GitHub, open `assets/documents`, choose **Add file → Upload files**, and upload the replacement.
3. Commit the change through a branch and merge after the checks pass, or commit to master when ready to publish.
4. Wait for **Actions → pages build and deployment** to succeed, then open https://kylejbush.github.io/assets/documents/resume.pdf. Refresh the PDF viewer if it has cached the previous copy.

No navigation, homepage, configuration, or code edits are needed. The main navigation **Resume** link and homepage **View Resume** button open this same file in a new tab. The PDF is served unchanged, allowing browser viewing, downloading, and printing.

The homepage intentionally omits Engineering Experience and Technical Skills sections. Individual project pages retain their engineering details. The UZ413 report is public. The full Micro-g CAD source PDF remains unpublished.

## Featured Projects

In `_data/profile.yml`, set `featured_projects` to two distinct project filenames without the .md extension, in display order. Example: `[hercules, micro-g-next]`. The cards reuse each project’s title, description, role, dates, status, thumbnail and applicable credit. Use `card_cover` and `card_cover_alt` for an overview-only illustration. The HERCULES diagram is a schematic, not propagated data.

The portfolio and previous/next links use ascending numeric `order`. Give each project a unique integer and place newer work first. Open a portfolio-* branch to run the browser checks before publishing.


## Personal information and LinkedIn
Edit `_data/profile.yml`. The information is reused across pages. Update `graduation` after graduating, and revise `introduction` and `about` accordingly.

To add LinkedIn, change the empty value to your real URL:
```yaml
linkedin: "https://www.linkedin.com/in/YOUR-ACTUAL-PROFILE/"
```
Keep it `""` until you have a public profile. Email is set once in `email`. Experience and skills use lists; copy a complete existing item to add another. Text after `>-` can wrap across indented lines.

## Reorder or remove a project
Change its numeric `order` field to reorder it. To remove it, open the project file, use the file menu's **Delete file**, and commit through a pull request. Remove unneeded public assets separately. Deleting a public file does not erase its Git history.

## Recover a problematic change
For a merged pull request, open that PR and select **Revert**. GitHub creates a new pull request restoring the previous content. Review and merge the revert. This preserves history.

For a small content mistake, open the file's **History**, inspect the earlier version, copy the correct content, and make a new edit. Do not force-push or reset history. If a build fails, inspect the failed Actions step; common causes are indentation, unclosed quotation marks, and incorrect filenames.

## Automated quality checks
The check workflow builds using GitHub's Jekyll Pages action. It checks local links, project ordering, missing optional assets, and all project routes. It temporarily adds a project, image, headshot, and PDF in the disposable runner, verifies their generated output, and removes them before the final build. These fixtures are never committed or deployed.

Browser checks use desktop, tablet, and mobile sizes to check overflow, navigation, cards, page errors, and accessibility. Screenshots are generated for review. Temporary fixtures are excluded from final screenshots.

The site has no analytics, external fonts, client-side dependencies, or required JavaScript. The browser tools are for testing only.

## Implementation notes
The active layouts are `_layouts/engineering.html` and `_layouts/engineering-project.html`. Styling is `assets/css/portfolio.css`; cards use `_includes/engineering-card.html`. Optional assets are checked against Jekyll's static-file inventory at build time. Uploading an image or PDF and rebuilding activates it without layout edits.

Do not upload transcripts, private resumes, confidential research data, internal records, or other people's contact details. This repository is public.

## Place figures within project sections
Use a `figures` list in the project front matter, with unique `id`, `path`, `alt`, and `caption` fields. Insert a figure between paragraphs using:

```liquid
{% include engineering-figure.html id="side" %}
```

Keep blank lines around the include. Figure images link to their full-resolution files. Existing `gallery` entries still render together at the bottom of a project.

Optional attribution fields on figures are `credit`, `source`, `license`, and `license_url`. For cover images, prefix each with `cover_`. Credits appear on the project page and on cards that use the cover. The NASA underwater photographs link to their exact Flickr source and listed CC BY-NC-SA 2.0 license. Preserve those credits and license links when replacing images; the image license is separate from the site's code license.

The CAD images are development-stage views extracted from the supplied PDF, with only surrounding whitespace removed. Their original annotations remain intact. The TNO trajectory is extracted from Figure 1 of the submitted report. Neither source PDF is included in this repository update. The Lunabotics group photograph is included with Kyle's authorization.
