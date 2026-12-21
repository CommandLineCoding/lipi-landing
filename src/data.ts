export const REPO = "https://github.com/CommandLineCoding/lipi";
export const ORG = "https://github.com/CommandLineCoding";

export const issue = (n: number) => `${REPO}/issues/${n}`;

export const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Privacy", href: "#privacy" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Contribute", href: "#contribute" },
  { label: "Docs", href: `${REPO}/tree/main/docs` },
];

export const measurements = [
  { label: "Median page overlap (IoU) on 287 held-out real photos", value: "0.977" },
  { label: "Real test pages with an overlap of 0.90 or more", value: "78%" },
  { label: "Time per preview frame on a Snapdragon 865, four threads", value: "15 ms" },
  { label: "Size of the page detector, PageNet", value: "687K parameters" },
];

export const steps = [
  {
    n: "01",
    title: "Find the page",
    body: "A small neural network marks the four corners on every preview frame. A classical detector takes over if it finds nothing.",
  },
  {
    n: "02",
    title: "Flatten it",
    body: "Perspective correction turns the photo into a flat page, and deskew straightens tilted lines of text.",
  },
  {
    n: "03",
    title: "Clean it up",
    body: "Shadow removal evens out the lighting. Then pick Auto, B&W, Gray or Color.",
  },
  {
    n: "04",
    title: "Save it",
    body: "Keep one page as an image, or many pages as a PDF made by Lipi's own PDF writer.",
  },
];

export type TerminalLine =
  | { kind: "comment"; text: string }
  | { kind: "cmd"; text: string }
  | { kind: "gap" };

export const cliDemo: TerminalLine[] = [
  { kind: "comment", text: "# find the four corners" },
  { kind: "cmd", text: "lipi-cli detect photo.jpg --json" },
  { kind: "gap" },
  { kind: "comment", text: "# flatten, clean and save" },
  { kind: "cmd", text: "lipi-cli scan photo.jpg -o page.png" },
  { kind: "gap" },
  { kind: "comment", text: "# several photos, one PDF" },
  { kind: "cmd", text: "lipi-cli pdf p1.jpg p2.jpg -o notes.pdf" },
];

export const buildDemo: TerminalLine[] = [
  { kind: "cmd", text: `git clone ${REPO}.git` },
  { kind: "cmd", text: "cd lipi" },
  { kind: "cmd", text: "cmake -S . -B build -G Ninja" },
  { kind: "cmd", text: "cmake --build build" },
  { kind: "cmd", text: "./build/cli/lipi-cli scan photo.jpg -o page.png" },
];

export const rules = [
  {
    title: "Nothing leaves your phone unless you send it",
    body: "Only an export, a share or a download that you start can reach the outside.",
  },
  {
    title: "No accounts, analytics, telemetry or ads",
    body: "There is nothing to sign up for and nothing that reports back.",
  },
  {
    title: "Open licences only",
    body: "Code and models are MIT, Apache-2.0, BSD or similar. No GPL or AGPL code is bundled.",
  },
  {
    title: "Every model is documented",
    body: "Each one ships with a model card, its training data and licence, and measured results.",
  },
];

export const goals = [
  {
    when: "today",
    title: "Work without the internet",
    body: "The app has no network permission. Nothing leaves the phone unless you export or share it.",
  },
  {
    when: "v0.1.0",
    title: "Ship on F-Droid with reproducible builds",
    body: "A signed APK, a reproducible build and F-Droid metadata are part of the first release.",
  },
  {
    when: "v0.2.0",
    title: "Read Bengali, Hindi and English",
    body: "Text recognition on the phone, searchable PDFs and search across scans, with error rates published in the model cards.",
  },
  {
    when: "v0.3.0",
    title: "Redaction you can check",
    body: "Redaction removes the pixels and the text underneath, and a verifier proves it.",
  },
  {
    when: "v1.0.0",
    title: "An open scanning API and an encrypted vault",
    body: "Other apps can scan through Lipi, scans can be signed, and documents can be kept encrypted.",
  },
];

export type Status = "in-progress" | "next" | "";

export const milestones: {
  version: string;
  title: string;
  body: string;
  date: string;
  status: Status;
}[] = [
  {
    version: "v0.1.0",
    title: "Android app",
    body: "Scan, adjust, enhance and export on real phones, from a signed, reproducible build.",
    date: "Dec 2026",
    status: "in-progress",
  },
  {
    version: "v0.2.0",
    title: "Text recognition",
    body: "Bengali, Hindi and English OCR, searchable PDFs, and search across your scans.",
    date: "Mar 2027",
    status: "next",
  },
  {
    version: "v0.3.0",
    title: "Layout and privacy",
    body: "Dewarped pages, tables, and redaction that removes both the pixels and the text.",
    date: "Jun 2027",
    status: "",
  },
  {
    version: "v0.4.0",
    title: "Workflow and library",
    body: "Tags and folders, page tools, sign and annotate, PDF/A and export presets.",
    date: "Sep 2027",
    status: "",
  },
  {
    version: "v0.5.0",
    title: "Capture and restoration",
    body: "Scan modes, several documents in one photo, glare and finger removal.",
    date: "Dec 2027",
    status: "",
  },
  {
    version: "v1.0.0",
    title: "Ecosystem and trust",
    body: "An open scanning API, signed scans, an encrypted vault and an accessibility pass.",
    date: "Mar 2028",
    status: "",
  },
];

export const remaining: {
  refs: { n: number; label: string }[] | null;
  text: string;
  state: "open" | "done" | "code merged";
}[] = [
  { refs: [{ n: 20, label: "#20" }, { n: 103, label: "#103" }], text: "Settle the two decisions on the right", state: "open" },
  { refs: [{ n: 104, label: "#104" }], text: "Document view", state: "code merged" },
  { refs: [{ n: 37, label: "#37" }], text: "Settings screen", state: "done" },
  { refs: [{ n: 38, label: "#38" }, { n: 105, label: "#105" }], text: "Dark and light check, slider fix", state: "open" },
  { refs: [{ n: 29, label: "#29" }, { n: 31, label: "#31" }], text: "Auto-capture and blur and low-light hints", state: "open" },
  { refs: [{ n: 167, label: "#167" }, { n: 106, label: "#106" }], text: "App icon, export default fix", state: "open" },
  {
    refs: [{ n: 41, label: "#41" }, { n: 42, label: "#42" }, { n: 45, label: "#45" }, { n: 44, label: "#44" }],
    text: "Dependency guard, reproducible builds, signed releases, F-Droid metadata",
    state: "open",
  },
  { refs: null, text: "Test on at least two phones, then a release candidate", state: "open" },
];

export const decisions = [
  {
    n: 20,
    title: "Bundle models or download them",
    body: "Decides whether one-tap model downloads exist and what the Settings and welcome screens say.",
  },
  {
    n: 103,
    title: "Keep original photos with each document",
    body: "Changes the stored format, so it has to be settled before the first release.",
  },
];

export const ways = [
  "Pick a good first issue",
  "Improve the docs and the CLI reference",
  "Send scanned test documents you have the right to share (#7)",
  "Give your view on open decisions, like the network model (#20)",
];

export const firstIssues = [
  { n: 167, title: "App icon from the logomark", labels: "android · design" },
  { n: 140, title: "Page numbers, headers and footers on export", labels: "export" },
  { n: 132, title: "Home-screen shortcuts and a Quick Settings tile", labels: "android" },
  { n: 120, title: "ID number validators: Aadhaar, PAN, IFSC, phone and email", labels: "ocr · privacy" },
  { n: 111, title: "Normalise Bengali and Devanagari digits in search and exports", labels: "ocr" },
  { n: 44, title: "fastlane metadata and F-Droid submission", labels: "infra · docs" },
];

export const footerColumns = [
  {
    title: "Project",
    links: [
      { label: "GitHub", href: REPO },
      { label: "Releases", href: `${REPO}/releases` },
      { label: "Milestones", href: `${REPO}/milestones` },
      { label: "Licence (MIT)", href: `${REPO}/blob/main/LICENSE` },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Architecture", href: `${REPO}/blob/main/docs/ARCHITECTURE.md` },
      { label: "C API", href: `${REPO}/blob/main/docs/CORE_API.md` },
      { label: "Model card", href: `${REPO}/blob/main/models/page-net/MODEL_CARD.md` },
      { label: "CLI reference", href: `${REPO}/blob/main/cli/README.md` },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Command Line Coding", href: ORG },
      { label: "Discussions", href: `${REPO}/discussions` },
      { label: "Security policy", href: `${REPO}/security/policy` },
    ],
  },
];
