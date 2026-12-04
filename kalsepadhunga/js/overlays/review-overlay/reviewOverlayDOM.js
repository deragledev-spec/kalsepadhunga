
/* KALSEPADHUNGA REVIEW PAGE — DOM Creation */

const MAX_MESSAGE_LENGTH = 1000;
const MAX_NAME_LENGTH = 60;

const icons = {
  send: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 2L11 13"></path>
      <path d="M22 2l-7 20-4-9-9-4z"></path>
    </svg>
  `,

  user: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4"></circle>
      <path d="M4 21v-2a8 8 0 0 1 16 0v2z"></path>
    </svg>
  `
};

function createField({
  id,
  label,
  hint,
  placeholder,
  maxLength,
  multiline = false,
  optional = false
}) {
  const field = document.createElement("div");
  field.className = "review-field";

  const labelElement = document.createElement("label");

  labelElement.className = "review-field__label";
  labelElement.htmlFor = id;

  labelElement.append(
    document.createTextNode(label + " ")
  );

  if (optional) {
    const optionalText = document.createElement("span");

    optionalText.className = "review-field__optional";
    optionalText.textContent = "Optional";

    labelElement.appendChild(optionalText);
  }

  const control = document.createElement(
    multiline ? "textarea" : "input"
  );

  control.id = id;
  control.name = id;

  control.className = multiline
    ? "review-input review-input--textarea"
    : "review-input review-input--text";

  control.placeholder = placeholder;
  control.maxLength = maxLength;

  if (multiline) {
    control.rows = 5;
    control.required = true;
  } else {
    control.type = "text";
    control.autocomplete = "off";
  }

  if (hint) {
    const hintElement = document.createElement("p");

    hintElement.className = "review-field__hint";
    hintElement.textContent = hint;

    field.append(
      labelElement,
      control,
      hintElement
    );
  } else {
    field.append(
      labelElement,
      control
    );
  }

  const counter = document.createElement("span");

  counter.className = "review-field__counter";
  counter.textContent = `0/${maxLength}`;

  field.appendChild(counter);

  return {
    field,
    control,
    counter
  };
}

export function createReviewPage() {
    const page = document.createElement("main");
    page.className = "review-page";

    // Header

    const header = document.createElement("header");
    header.className = "review-page__header";

    const backBtn = document.createElement("div");
    backBtn.className = "review-page__header-back-btn";

    backBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round">
        <path d="m15 18-6-6 6-6"></path>
        </svg>
    `;

    const headerTitle = document.createElement("h1");

    headerTitle.className = "review-page__header-title";
    headerTitle.textContent = "Feedback & Suggestions";

    const rightSpacer = document.createElement("div");
    rightSpacer.className = "review-page__header-spacer";

    header.append(
    backBtn,
    headerTitle,
    rightSpacer
    );

    // Main content

    const content = document.createElement("div");
    content.className = "review-page__content";

    // Intro

    const intro = document.createElement("section");
    intro.className = "review-page__intro";

    const eyebrow = document.createElement("p");

    eyebrow.className = "review-page__eyebrow";
    eyebrow.textContent = "Your feedback matters";

    const title = document.createElement("h2");

    title.className = "review-page__title";
    title.textContent = "Help us make learning easier.";

    const description = document.createElement("p");

    description.className = "review-page__description";

    description.textContent =
    "Found an issue, have an idea, or want to suggest an improvement? We'd love to hear from you.";

    intro.append(
    eyebrow,
    title,
    description
    );

    // Form card

    const card = document.createElement("section");
    card.className = "review-card";

    const heading = document.createElement("h2");

    heading.className = "review-card__heading";
    heading.textContent = "Share your feedback";

    const hint = document.createElement("p");

    hint.className = "review-card__hint";

    hint.textContent =
    "Your suggestions help us improve KalSePadhunga for students.";

    // Optional name field

    const nameField = createField({
    id: "review-name",
    label: "Your name",
    placeholder: "Enter your name",
    maxLength: MAX_NAME_LENGTH,
    optional: true
    });

    // Feedback type

    const typeField = document.createElement("div");

    typeField.className = "review-field";

    const typeLabel = document.createElement("label");

    typeLabel.className = "review-field__label";
    typeLabel.htmlFor = "review-type";

    typeLabel.textContent =
    "What would you like to share?";

    const typeSelect = document.createElement("select");

    typeSelect.id = "review-type";
    typeSelect.name = "type";

    typeSelect.className =
    "review-input review-input--select";

    const options = [
    ["general_feedback", "General Feedback"],
    ["bug_report", "Report a Problem"],
    ["feature_request", "Suggest a Feature"],
    ["pyq_issue", "PYQ / Data Issue"]
    ];

    options.forEach(([value, label]) => {
    const option = document.createElement("option");

    option.value = value;
    option.textContent = label;

    typeSelect.appendChild(option);
    });

    typeField.append(
    typeLabel,
    typeSelect
    );

    // Message field

    const messageField = createField({
    id: "review-message",
    label: "Your message",
    hint: "Tell us what happened or explain your suggestion.",
    placeholder: "Write your feedback here...",
    maxLength: MAX_MESSAGE_LENGTH,
    multiline: true
    });

    // Submit button

    const submit = document.createElement("button");

    submit.type = "submit";
    submit.className = "review-submit";

    submit.innerHTML = `
    ${icons.send}
    <span>Submit Feedback</span>
    `;

    // Form

    const form = document.createElement("form");

    form.className = "review-form";
    form.noValidate = true;

    form.append(
    nameField.field,
    typeField,
    messageField.field,
    submit
    );

    card.append(
    heading,
    hint,
    form
    );

    // Status container

    const status = document.createElement("div");

    status.className = "review-status";

    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    // Footer note

    const note = document.createElement("p");

    note.className = "review-page__note";

    note.textContent =
    "No account required. Please avoid sharing sensitive personal information.";

    // Assemble page

    content.append(
    intro,
    card,
    status,
    note
    );

    page.append(
    header,
    content
    );

    // Return elements required by other modules

    return {
    page,
    form,

    name: nameField.control,
    nameCounter: nameField.counter,

    type: typeSelect,

    message: messageField.control,
    messageCounter: messageField.counter,

    submit,
    status
    };
}
