# AI rights workbench

An interactive classroom page on media, generative AI and intellectual property, built around the job of rights clearance. Students add an image, audio, video, text or link, tag the parts that are borrowed or made with AI, and judge how risky each one is. The page then connects each tag to the UK and EU laws involved and shows who would clear it on a production, who to contact and what paperwork is needed. A clearance log keeps track of whether the work is ready to release.

Everything is in `index.html`, with no accounts, cookies or analytics of its own. Files and pasted text stay in the browser. YouTube and Vimeo links load that company's player, which can see the visitor; a content security policy blocks all other outgoing requests. YouTube videos need the page to be on a website, so they may not play when the file is opened directly from a computer.

The tool does not recognise works, music or faces. It applies fixed rules to the tags students place.

Clearance roles, contacts and paperwork are in the `CLEAR` list in `index.html`. They describe general UK practice.

To update the law, edit the section marked LEGAL CONTENT in `index.html`, along with the dates in the footer and the copied findings. The positions were compiled on 26 December 2026, partly from legal commentary, and should be checked against the linked sources before teaching.

The typeface is Instrument Sans, used under the SIL Open Font License 1.1.
