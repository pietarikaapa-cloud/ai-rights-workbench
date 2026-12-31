# AI rights workbench

A free classroom tool for students to check creative work against copyright, IP and AI rules in the UK and EU.

Open it at https://pietarikaapa-cloud.github.io/ai-rights-workbench/

It has four pages:

- `index.html` asks whether to check your own work or existing work
- `check.html` takes a file or link and shows which laws apply, what to do and what is possible in research
- `law.html` lists laws, guides and cases
- `scholarship.html` lists academic reading

There is no sign-in or tracking. The browser keeps a copy of the tool itself so that it opens quickly and offline, but nothing a student adds. Files stay in the browser. YouTube and Vimeo links load those companies' players, which can see that someone is watching.

## What it can recognise

For an uploaded file it looks for faces, voices, music, written words (including common brands, characters and picture agencies), saved credits and hidden AI labels. For a YouTube or Vimeo link it only gets the title. It ticks suggestions, which the student can change. It also compares pictures with about 90 characters, 50 brands and 30 art styles by sight, and gets some of them wrong. It can't identify a particular artwork, song or person, or tell by looking whether something was made with AI.

All of this runs in the browser. The `recognise` folder holds the models and libraries: MediaPipe with BlazeFace and YAMNet (Apache 2.0), Tesseract (Apache 2.0), and ONNX Runtime with OpenAI's CLIP (MIT). `sight.json` holds the characters, brands and styles as numbers, so that list can't be edited by hand. The usage logging address in MediaPipe has been removed, and the page blocks outside connections. The word lists are in `rules.js`.

## Installing on a phone

The site is also an installable app. `qr.png` opens the page with instructions for adding it to a home screen. No app store is involved, and updates arrive by themselves.

## Editing

To change any wording, law or reading, edit `rules.js`. The date at the top of that file is when the law was last checked.

A tab on every page says the tool was made with AI, asks students to fact-check it and sets out ethical concerns. Its wording is at the end of `app.js`.

This is a simplified teaching guide, not legal advice. The font is Instrument Sans, under the SIL Open Font License.
