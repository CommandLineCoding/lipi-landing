export const REPO = "https://github.com/CommandLineCoding/lipi";
export const ORG = "https://github.com/CommandLineCoding";

export const issue = (n: number) => `${REPO}/issues/${n}`;
export const LATEST_RELEASE = `${REPO}/releases/latest`;
export const CHECK_DOWNLOAD = `${REPO}#checking-a-download`;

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
    body: "The first release is out with a signed APK and a reproducible build. The F-Droid listing is next.",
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

export type Status = "released" | "next" | "";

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
    status: "released",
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
  { refs: [{ n: 44, label: "#44" }], text: "F-Droid submission", state: "open" },
  { refs: [{ n: 46, label: "#46" }, { n: 48, label: "#48" }], text: "Text recognition pipeline and the evaluation of its error rates", state: "open" },
  { refs: [{ n: 108, label: "#108" }], text: "Model pack format and signatures", state: "open" },
  { refs: [{ n: 49, label: "#49" }], text: "Bengali and Hindi packs", state: "open" },
  {
    refs: [{ n: 51, label: "#51" }, { n: 52, label: "#52" }, { n: 54, label: "#54" }, { n: 53, label: "#53" }],
    text: "Searchable PDF, full-text search and background text recognition",
    state: "open",
  },
  { refs: [{ n: 109, label: "#109" }, { n: 110, label: "#110" }], text: "Models screen and adding a model from a file", state: "open" },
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
    body: "Changes the stored format. Changing it after release needs a migration for every user's library.",
  },
];

export const ways = [
  "Pick a good first issue",
  "Improve the docs and the CLI reference",
  "Send scanned test documents you have the right to share (#7)",
  "Give your view on open decisions, like the network model (#20)",
];

export const firstIssues = [
  { n: 140, title: "Page numbers, headers and footers on export", labels: "export" },
  { n: 132, title: "Home-screen shortcuts and a Quick Settings tile", labels: "android" },
  { n: 120, title: "ID number validators: Aadhaar, PAN, IFSC, phone and email", labels: "ocr, privacy" },
  { n: 111, title: "Normalise Bengali and Devanagari digits in search and exports", labels: "ocr" },
  { n: 44, title: "fastlane metadata and F-Droid submission", labels: "infra, docs" },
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

export const systemClients = [
  {
    title: "Android app",
    stack: "Kotlin, Jetpack Compose, Material 3",
    points: [
      "CameraX: preview and capture",
      "Room database: documents and pages",
      "Screens follow the Figma design",
    ],
  },
  {
    title: "lipi-cli",
    stack: "Linux command-line tool",
    points: [
      "detect, scan, pdf and bench commands",
      "Used to develop and measure the pipeline without a phone",
    ],
  },
];

export const coreModules = [
  "page detector",
  "classical detector",
  "corner smoother",
  "perspective warp",
  "deskew and rotate",
  "enhance and filters",
  "PDF writer",
];

export const modelPoints = [
  "PageNet: 687K parameters, 256 x 256 input, returns four corners and the page orientation",
  "Trained in PyTorch, checked in ONNX, converted to ncnn",
  "Each model has a model card, a dataset card and its training script in models/ and ml/",
];

export type Where = "app" | "model" | "core";

export const pipeline: { title: string; body: string; fn?: string; where: Where }[] = [
  { title: "Preview frame", body: "CameraX passes a small frame to the core on every preview.", where: "app" },
  {
    title: "Find the corners",
    body: "PageNet marks four corners. The classical detector is the fallback.",
    fn: "lipi_detector_detect",
    where: "model",
  },
  {
    title: "Hold steady",
    body: "The smoother stops the outline from jittering and says when the page is still.",
    fn: "lipi_smoother_update",
    where: "core",
  },
  {
    title: "Capture and adjust",
    body: "The full photo is taken, and you can drag the corners on the Adjust screen.",
    where: "app",
  },
  {
    title: "Flatten",
    body: "The page is warped to its real shape, then straightened and turned upright.",
    fn: "lipi_estimate_page_size, lipi_estimate_skew, lipi_rotate",
    where: "core",
  },
  {
    title: "Clean",
    body: "Shadow removal, then the Auto, B&W, Gray or Color filter.",
    fn: "lipi_enhance",
    where: "core",
  },
  {
    title: "Save as PDF",
    body: "Pages go into Lipi's own PDF writer, or are saved as JPG.",
    fn: "lipi_pdf_add_page_jpeg, lipi_pdf_finish",
    where: "core",
  },
];
