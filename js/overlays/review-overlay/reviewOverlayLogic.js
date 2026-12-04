
/* KALSEPADHUNGA REVIEW PAGE — Business Logic */

// STATUS MANAGEMENT

export function setStatus(status, message, type) {
  status.textContent = message;

  status.className =
    `review-status review-status--${type} is-visible`;
}

export function clearStatus(status) {
  status.textContent = "";
  status.className = "review-status";
}

// PAYLOAD CREATION

export function createReviewPayload({
  name,
  type,
  message
}) {
  return {
    name: name.value.trim() || null,

    type: type.value,

    message: message.value.trim(),

    diagnostics: getSystemDiagnostics()
  };
}

// BROWSER INFORMATION

export function getBrowserInfo() {
  const ua = navigator.userAgent || "";

  let browser = "unknown";
  let browserVersion = null;

  const patterns = [
    ["Edge", /Edg\/([\d.]+)/],
    ["Opera", /OPR\/([\d.]+)/],
    ["Samsung Internet", /SamsungBrowser\/([\d.]+)/],
    ["Firefox", /Firefox\/([\d.]+)/],
    ["Chrome", /Chrome\/([\d.]+)/],
    ["Safari", /Version\/([\d.]+).*Safari/]
  ];

  for (const [name, pattern] of patterns) {
    const match = ua.match(pattern);

    if (match) {
      browser = name;
      browserVersion = match[1];

      break;
    }
  }

  return {
    browser,
    browserVersion,
    userAgent: ua || null
  };
}

// SYSTEM DIAGNOSTICS

export function getSystemDiagnostics() {
  const browserInfo = getBrowserInfo();

  return {
    platform:
      navigator.userAgentData?.platform ||
      navigator.platform ||
      null,

    ...browserInfo,

    screenSize: {
      width: window.screen?.width ?? null,
      height: window.screen?.height ?? null
    },

    viewportSize: {
      width: window.innerWidth,
      height: window.innerHeight
    },

    devicePixelRatio:
      window.devicePixelRatio || 1,

    language:
      navigator.language || null,

    timezone:
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      null,

    onlineStatus: navigator.onLine,

    connectionType:
      navigator.connection?.effectiveType || null,

    pagePath:
      window.location.pathname,

    collectedAt:
      new Date().toISOString()
  };
}
