# Miles Greenberg — Engineering Portfolio

Static site. No build step for the site itself.

- `index.html` — the whole site. All text lives in the CONTENT block near the top of the `<script>` (FIGS, JOBS, GROUPS, PROJS, SKILLS, EDU). The comment there explains every field.
- `media/` — photos (`.jpg`) and clips (`.mp4`) referenced from PROJS.
- `resume/resume.html` — source for `media/Miles-Greenberg-Resume.pdf`. Edit it, then rebuild the PDF with `node resume/build.js` (needs Playwright + Chromium). The script warns if the resume spills past one page.

To add a project photo: drop the file in `media/`, then add `{s:"media/your-file.jpg",c:"Caption"}` to that project's `media` list.
