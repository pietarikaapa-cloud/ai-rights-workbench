# AI rights workbench

A free classroom tool for students to check creative work against copyright, IP and AI rules in the UK and EU.

Open it at https://pietarikaapa-cloud.github.io/ai-rights-workbench/

It has four pages:

- `index.html` asks whether to check your own work or existing work
- `check.html` takes a file or link and shows which laws apply, what to do and what is possible in research
- `law.html` lists laws, guides and cases
- `scholarship.html` lists academic reading

There is no sign-in, tracking or storage. Files stay in the browser. YouTube and Vimeo links load those companies' players, which can see that someone is watching.

## What it can recognise

For an uploaded file it looks for faces, voices, music, written words (including common brands, characters and picture agencies), saved credits and hidden AI labels. For a YouTube or Vimeo link it only gets the title. It ticks suggestions, which the student can change. It can't identify a particular artwork, song or person, or tell by looking whether something was made with AI.

All of this runs in the browser. The `recognise` folder holds the models and libraries: MediaPipe with BlazeFace and YAMNet (Apache 2.0), and Tesseract (Apache 2.0). The usage logging address in MediaPipe has been removed, and the page blocks outside connections. The word lists are in `rules.js`.

## Editing

To change any wording, law or reading, edit `rules.js`. The date at the top of that file is when the law was last checked.

This is a simplified teaching guide, not legal advice. The font is Instrument Sans, under the SIL Open Font License.
