import { execFileSync } from "child_process";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { Resvg } from "@resvg/resvg-js";
import nodemailer from "nodemailer";

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const getInitials = (name) => {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "VM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const toPascalCase = (value) =>
  String(value)
    .split(/[-_]/g)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");

const isUsableEmail = (email) => {
  if (!email || typeof email !== "string") return false;
  const trimmed = email.trim().toLowerCase();
  if (!trimmed.includes("@")) return false;
  if (trimmed.endsWith("users.noreply.github.com")) return false;
  if (trimmed.includes("noreply")) return false;
  if (trimmed.endsWith("[bot]@users.noreply.github.com")) return false;
  return true;
};

const githubRequest = async (url, token, options = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "velo-motions-contributor-card",
      ...(options.headers || {}),
    },
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`GitHub API ${response.status}: ${body}`);
  }
  return response.json();
};

const fetchAvatarDataUri = async (avatarUrl) => {
  if (!avatarUrl) return null;
  try {
    const separator = avatarUrl.includes("?") ? "&" : "?";
    const response = await fetch(`${avatarUrl}${separator}s=160`);
    if (!response.ok) return null;
    const contentType = response.headers.get("content-type") || "image/png";
    const buffer = Buffer.from(await response.arrayBuffer());
    return `data:${contentType};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
};

const detectSceneFromDiff = (baseSha, headSha) => {
  if (!baseSha || !headSha) return null;
  try {
    const output = execFileSync(
      "git",
      ["diff", "--name-only", `${baseSha}...${headSha}`],
      { encoding: "utf8" }
    );
    const match = output
      .split(/\r?\n/)
      .map((line) => line.match(/^src\/remotion\/videos\/([^/]+)\//))
      .find(Boolean);
    if (!match) return null;
    const folder = match[1];
    return folder.charAt(0).toUpperCase() + folder.slice(1);
  } catch {
    return null;
  }
};

const detectRoleFromRegistry = (sceneName) => {
  try {
    const registryText = readFileSync("src/remotion/registry.ts", "utf8");
    const target = sceneName.toLowerCase();
    const regex = /id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*category:\s*"([^"]+)"/g;
    let match;
    while ((match = regex.exec(registryText)) !== null) {
      const normalizedId = match[1].replace(/-/g, "").toLowerCase();
      const normalizedName = match[2].replace(/[^a-z0-9]/gi, "").toLowerCase();
      if (normalizedId === target || normalizedName === target) {
        return match[3].toUpperCase();
      }
    }
  } catch {
    return "FEATURE";
  }
  return "CONTRIBUTOR";
};

const buildCardSvg = ({
  name,
  handle,
  scene,
  role,
  prNumber,
  dateLabel,
  avatarDataUri,
}) => {
  const safeName = escapeXml(name);
  const safeHandle = escapeXml(handle.replace(/^@/, ""));
  const safeScene = escapeXml(scene);
  const safeRole = escapeXml(role.toUpperCase());
  const safePr = escapeXml(String(prNumber).replace(/^#/, ""));
  const safeDate = escapeXml(dateLabel);
  const initials = escapeXml(getInitials(name || handle));

  const nameFontSize = name.length > 20 ? 34 : name.length > 15 ? 40 : 46;
  const sceneBoxWidth = Math.min(340, Math.max(190, scene.length * 14 + 110));
  const roleBoxX = 56 + sceneBoxWidth + 14;

  const avatarMarkup = avatarDataUri
    ? `<clipPath id="avatarClip"><circle cx="96" cy="284" r="40" /></clipPath>
    <circle cx="96" cy="284" r="43" fill="#181818" stroke="#56a065" stroke-width="1.8" />
    <image href="${avatarDataUri}" x="56" y="244" width="80" height="80" clip-path="url(#avatarClip)" preserveAspectRatio="xMidYMid slice" />`
    : `<circle cx="96" cy="284" r="42" fill="#202620" stroke="#56a065" stroke-width="1.8" />
    <text x="96" y="294" text-anchor="middle" fill="#9dcd8f" font-family="DejaVu Sans, Arial, sans-serif" font-size="28" font-weight="600">${initials}</text>`;

  return `<svg width="1280" height="720" viewBox="0 0 1280 720" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#131313" />
      <stop offset="55%" stop-color="#181818" />
      <stop offset="100%" stop-color="#162018" />
    </linearGradient>
    <radialGradient id="glowRight" cx="980" cy="300" r="440" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#56a065" stop-opacity="0.26" />
      <stop offset="55%" stop-color="#3e7e4a" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#181818" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowTop" cx="220" cy="80" r="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#9dcd8f" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#181818" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="barMint" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9dcd8f" stop-opacity="0.95" />
      <stop offset="100%" stop-color="#3e7e4a" stop-opacity="0.22" />
    </linearGradient>
    <linearGradient id="barMid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#56a065" stop-opacity="0.82" />
      <stop offset="100%" stop-color="#223726" stop-opacity="0.16" />
    </linearGradient>
    <linearGradient id="barDeep" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3e7e4a" stop-opacity="0.58" />
      <stop offset="100%" stop-color="#18211a" stop-opacity="0.12" />
    </linearGradient>
    <linearGradient id="curveGrad" x1="780" y1="410" x2="1172" y2="218" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#3e7e4a" stop-opacity="0.35" />
      <stop offset="48%" stop-color="#9dcd8f" stop-opacity="1" />
      <stop offset="100%" stop-color="#9dcd8f" stop-opacity="0.65" />
    </linearGradient>
    <linearGradient id="curveFill" x1="976" y1="210" x2="976" y2="410" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#9dcd8f" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#3e7e4a" stop-opacity="0" />
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#262626" stroke-width="0.8" />
    </pattern>
  </defs>

  <rect width="1280" height="720" fill="url(#bg)" />
  <rect width="1280" height="720" fill="url(#grid)" opacity="0.7" />
  <rect width="1280" height="720" fill="url(#glowRight)" />
  <rect width="1280" height="720" fill="url(#glowTop)" />

  <rect x="32" y="32" width="1216" height="656" rx="16" stroke="#2c2c2c" stroke-width="1.2" />
  <line x1="32" y1="112" x2="1248" y2="112" stroke="#2c2c2c" stroke-width="1" />
  <line x1="32" y1="604" x2="1248" y2="604" stroke="#2c2c2c" stroke-width="1" />
  <line x1="726" y1="112" x2="726" y2="604" stroke="#262626" stroke-width="1" />

  <g stroke="#56a065" stroke-width="1.5" opacity="0.7">
    <path d="M56 64V52H68" />
    <path d="M1224 64V52H1212" />
    <path d="M56 656V668H68" />
    <path d="M1224 656V668H1212" />
  </g>

  <g transform="translate(56, 56)">
    <rect x="0" y="0" width="36" height="32" rx="8" fill="#181818" stroke="#52525b" stroke-width="1.5" />
    <path d="M6 22C11.5 22 13.5 9.5 18 9.5C22.5 9.5 24.5 22 30 12.5" stroke="#9dcd8f" stroke-width="2" stroke-linecap="round" />
    <circle cx="30" cy="12.5" r="2.4" fill="#9dcd8f" />
    <text x="50" y="22" fill="#f5f5f5" font-family="DejaVu Sans, Arial, sans-serif" font-size="19" font-weight="400">Velo Motions</text>
  </g>

  <g transform="translate(954, 56)">
    <rect x="0" y="0" width="270" height="32" rx="16" fill="#202520" stroke="#334535" stroke-width="1.2" />
    <circle cx="20" cy="16" r="4.2" fill="#9dcd8f" />
    <text x="34" y="21" fill="#9dcd8f" font-family="DejaVu Sans Mono, monospace" font-size="12.5" letter-spacing="1.2">VERIFIED CONTRIBUTOR</text>
  </g>

  <text x="56" y="182" fill="#9dcd8f" font-family="DejaVu Sans Mono, monospace" font-size="13" letter-spacing="2.2">MERGED PULL REQUEST · #${safePr}</text>

  ${avatarMarkup}

  <text x="160" y="282" fill="#f5f5f5" font-family="DejaVu Sans, Arial, sans-serif" font-size="${nameFontSize}" font-weight="400">${safeName}</text>
  <text x="160" y="315" fill="#9ca3af" font-family="DejaVu Sans Mono, monospace" font-size="17">@${safeHandle}</text>

  <text x="56" y="394" fill="#9ca3af" font-family="DejaVu Sans, Arial, sans-serif" font-size="19">Contributed a standalone 1080p motion scene</text>
  <text x="56" y="422" fill="#9ca3af" font-family="DejaVu Sans, Arial, sans-serif" font-size="19">to the open-source hackathon video library.</text>

  <g>
    <rect x="56" y="472" width="${sceneBoxWidth}" height="52" rx="10" fill="#1e221e" stroke="#2f3a30" stroke-width="1.2" />
    <text x="76" y="503" fill="#6b7280" font-family="DejaVu Sans Mono, monospace" font-size="12.5">SCENE</text>
    <text x="132" y="504" fill="#9dcd8f" font-family="DejaVu Sans Mono, monospace" font-size="15.5">${safeScene}</text>

    <rect x="${roleBoxX}" y="472" width="156" height="52" rx="10" fill="#1e221e" stroke="#2f3a30" stroke-width="1.2" />
    <text x="${roleBoxX + 78}" y="503" text-anchor="middle" fill="#f5f5f5" font-family="DejaVu Sans Mono, monospace" font-size="13.5" letter-spacing="0.8">${safeRole}</text>
  </g>

  <text x="56" y="562" fill="#6b7280" font-family="DejaVu Sans Mono, monospace" font-size="12.5" letter-spacing="0.8">1080P · 30FPS · REMOTION · NEXT.JS</text>

  <g>
    <rect x="814" y="152" width="388" height="236" rx="14" fill="#1b201b" stroke="#2d3a2f" stroke-width="1.2" transform="rotate(-4 1008 270)" />
    <rect x="794" y="176" width="388" height="236" rx="14" fill="#1a1f1a" stroke="#364a39" stroke-width="1.2" transform="rotate(2 988 294)" />
    <rect x="774" y="196" width="406" height="246" rx="14" fill="#161916" stroke="#56a065" stroke-width="1.4" />

    <rect x="774" y="196" width="406" height="36" rx="14" fill="#1d231e" />
    <rect x="774" y="218" width="406" height="14" fill="#1d231e" />
    <line x1="774" y1="232" x2="1180" y2="232" stroke="#2b382d" stroke-width="1" />
    <circle cx="798" cy="214" r="4.5" fill="#3e7e4a" />
    <circle cx="815" cy="214" r="4.5" fill="#56a065" />
    <circle cx="832" cy="214" r="4.5" fill="#9dcd8f" />
    <text x="1158" y="219" text-anchor="end" fill="#9dcd8f" font-family="DejaVu Sans Mono, monospace" font-size="11.5">${safeScene}.tsx</text>

    <path d="M 800 398 C 858 398, 882 328, 944 330 C 1006 332, 1028 266, 1154 260 L 1154 406 L 800 406 Z" fill="url(#curveFill)" />
    <path d="M 800 398 C 858 398, 882 328, 944 330 C 1006 332, 1028 266, 1154 260" stroke="url(#curveGrad)" stroke-width="2.6" stroke-linecap="round" fill="none" />

    <line x1="888" y1="329" x2="1002" y2="331" stroke="#9dcd8f" stroke-width="1.1" stroke-dasharray="4 4" opacity="0.55" />
    <circle cx="888" cy="329" r="3.5" fill="#56a065" />
    <circle cx="1002" cy="331" r="3.5" fill="#56a065" />

    <circle cx="944" cy="330" r="14" stroke="#9dcd8f" stroke-opacity="0.28" stroke-width="1.2" />
    <rect x="938" y="324" width="12" height="12" rx="2" fill="#9dcd8f" transform="rotate(45 944 330)" />
    <rect x="1086" y="266" width="10" height="10" rx="2" fill="#56a065" transform="rotate(45 1091 271)" />
    <circle cx="800" cy="398" r="4.5" fill="#3e7e4a" />
    <circle cx="1154" cy="260" r="5" fill="#9dcd8f" />

    <g stroke="#29342a" stroke-width="1">
      <line x1="800" y1="414" x2="1154" y2="414" />
      <line x1="800" y1="409" x2="800" y2="419" />
      <line x1="888" y1="410" x2="888" y2="418" />
      <line x1="977" y1="408" x2="977" y2="420" stroke="#9dcd8f" />
      <line x1="1065" y1="410" x2="1065" y2="418" />
      <line x1="1154" y1="409" x2="1154" y2="419" />
    </g>

    <g transform="translate(774, 466)">
      <rect x="0" y="54" width="24" height="46" rx="4" fill="url(#barDeep)" />
      <rect x="34" y="28" width="24" height="72" rx="4" fill="url(#barMid)" />
      <rect x="68" y="6" width="24" height="94" rx="4" fill="url(#barMint)" />
      <rect x="102" y="38" width="24" height="62" rx="4" fill="url(#barDeep)" />
      <rect x="136" y="18" width="24" height="82" rx="4" fill="url(#barMid)" />
      <rect x="170" y="48" width="24" height="52" rx="4" fill="url(#barDeep)" />
      <rect x="204" y="10" width="24" height="90" rx="4" fill="url(#barMint)" />
      <rect x="238" y="32" width="24" height="68" rx="4" fill="url(#barMid)" />
      <rect x="272" y="52" width="24" height="48" rx="4" fill="url(#barDeep)" />
      <rect x="306" y="20" width="24" height="80" rx="4" fill="url(#barMint)" />
      <rect x="340" y="40" width="24" height="60" rx="4" fill="url(#barMid)" />
      <rect x="374" y="60" width="24" height="40" rx="4" fill="url(#barDeep)" />
    </g>
  </g>

  <text x="56" y="652" fill="#9ca3af" font-family="DejaVu Sans Mono, monospace" font-size="13" letter-spacing="1.2">MERGED ${safeDate}</text>
  <text x="640" y="652" text-anchor="middle" fill="#6b7280" font-family="DejaVu Sans Mono, monospace" font-size="13" letter-spacing="1">OPEN-SOURCE MOTION LIBRARY</text>
  <text x="1224" y="652" text-anchor="end" fill="#9dcd8f" font-family="DejaVu Sans Mono, monospace" font-size="13">velo-motions.vercel.app</text>
</svg>`;
};

const buildEmailHtml = ({
  firstName,
  handle,
  scene,
  role,
  prNumber,
  prUrl,
  filename,
  pngUrl,
  svgUrl,
}) => {
  const safeFirstName = escapeXml(firstName);
  const safeHandle = escapeXml(handle.replace(/^@/, ""));
  const safeScene = escapeXml(scene);
  const safeRole = escapeXml(role.toUpperCase());
  const safePr = escapeXml(String(prNumber).replace(/^#/, ""));
  const safePrUrl = escapeXml(prUrl);
  const safeFilename = escapeXml(filename);
  const safePngUrl = escapeXml(pngUrl);
  const safeSvgUrl = escapeXml(svgUrl);

  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:28px 16px;background-color:#121212;font-family:Arial,Helvetica,sans-serif;color:#f5f5f5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#181818;border:1px solid #2c2c2c;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="padding:18px 26px;border-bottom:1px solid #2c2c2c;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-size:15px;color:#f5f5f5;font-weight:600;letter-spacing:-0.2px;">Velo Motions</td>
                  <td align="right">
                    <span style="display:inline-block;padding:4px 12px;border-radius:999px;background-color:#202520;border:1px solid #334535;font-family:monospace;font-size:11px;color:#9dcd8f;letter-spacing:0.6px;">PR #${safePr} MERGED</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:30px 26px 26px;">
              <p style="margin:0 0 10px;font-family:monospace;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#9dcd8f;">Thank You</p>
              <h1 style="margin:0 0 16px;font-size:26px;font-weight:400;line-height:1.25;color:#f5f5f5;">Hi ${safeFirstName}, thank you for contributing to Velo Motions.</h1>

              <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#c7cbd1;">
                Your pull request <strong style="color:#f5f5f5;">#${safePr}</strong> has been reviewed and merged into <code style="color:#9dcd8f;">main</code>. Contributions like yours help hackathon builders ship sharper demo videos without spending hours editing timelines.
              </p>

              <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#9ca3af;">
                Here is a quick summary of what is now live:
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#1d201d;border:1px solid #2c2c2c;border-radius:10px;margin-bottom:24px;">
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #2a2e2a;font-size:13px;color:#9ca3af;">Contributor</td>
                  <td align="right" style="padding:14px 18px;border-bottom:1px solid #2a2e2a;font-family:monospace;font-size:13px;color:#f5f5f5;">@${safeHandle}</td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #2a2e2a;font-size:13px;color:#9ca3af;">Scene</td>
                  <td align="right" style="padding:14px 18px;border-bottom:1px solid #2a2e2a;font-family:monospace;font-size:13px;color:#9dcd8f;">${safeScene}</td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;font-size:13px;color:#9ca3af;">Category</td>
                  <td align="right" style="padding:14px 18px;font-family:monospace;font-size:13px;color:#f5f5f5;">${safeRole} · 1080P 30FPS</td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:26px;">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="https://velo-motions.vercel.app/templates" style="display:inline-block;padding:11px 22px;border-radius:999px;background-color:#ffffff;color:#181818;font-size:12px;font-weight:700;text-decoration:none;">Explore Live Templates</a>
                  </td>
                  <td>
                    <a href="${safePrUrl}" style="display:inline-block;padding:10px 20px;border-radius:999px;border:1px solid #3a3a3a;color:#f5f5f5;font-size:12px;font-weight:600;text-decoration:none;">View Merged PR</a>
                  </td>
                </tr>
              </table>

              <div style="padding:18px 20px;background-color:#151815;border:1px dashed #3e7e4a;border-radius:10px;">
                <p style="margin:0 0 6px;font-family:monospace;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#9dcd8f;">Your Contributor Card</p>
                <p style="margin:0 0 14px;font-size:13px;line-height:1.6;color:#9ca3af;">
                  Your personalized <strong style="color:#f5f5f5;">1280×720</strong> card is attached as <code style="color:#f5f5f5;">${safeFilename}</code> and also available via direct download below for LinkedIn, X, your resume, or your portfolio.
                </p>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="padding-right:10px;">
                      <a href="${safePngUrl}" download="${safeFilename}" style="display:inline-block;padding:9px 18px;border-radius:999px;background-color:#56a065;color:#111611;font-size:12px;font-weight:700;text-decoration:none;">Download PNG Card</a>
                    </td>
                    <td>
                      <a href="${safeSvgUrl}" download style="display:inline-block;padding:8px 16px;border-radius:999px;border:1px solid #3e7e4a;color:#9dcd8f;font-size:12px;font-weight:600;text-decoration:none;">Download SVG</a>
                    </td>
                  </tr>
                </table>
              </div>

              <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#c7cbd1;">
                Thanks again for building in the open,<br />
                <strong style="color:#f5f5f5;">Fleming John · Velo Motions</strong>
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 26px;background-color:#1b1b1b;border-top:1px solid #2c2c2c;font-size:12px;line-height:1.5;color:#6b7280;">
              Sent automatically after your PR merged into <span style="color:#9ca3af;">FlemingJohn/velo-motions</span> · <a href="https://velo-motions.vercel.app" style="color:#9dcd8f;text-decoration:none;">velo-motions.vercel.app</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

const run = async () => {
  const mode = process.env.MODE || "all";
  const eventName = process.env.GITHUB_EVENT_NAME || "workflow_dispatch";
  const eventPath = process.env.GITHUB_EVENT_PATH;
  const repo = process.env.GITHUB_REPOSITORY || "FlemingJohn/velo-motions";
  const token = process.env.GITHUB_TOKEN;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  const eventData = eventPath ? JSON.parse(readFileSync(eventPath, "utf8")) : {};
  const isManualTest = eventName === "workflow_dispatch";

  let name = process.env.TEST_NAME || "Contributor";
  let handle = process.env.TEST_HANDLE || "contributor";
  let scene = process.env.TEST_SCENE || "NewScene";
  let role = process.env.TEST_ROLE || "FEATURE";
  let prNumber = process.env.TEST_PR_NUMBER || "1";
  let prUrl = `https://github.com/${repo}`;
  let recipientEmail = process.env.TEST_EMAIL || "";
  let avatarUrl = "";

  if (!isManualTest && eventData.pull_request) {
    const pr = eventData.pull_request;
    if (!pr.merged) {
      console.log("PR was closed without merging. Skipping.");
      return;
    }

    handle = pr.user.login;
    name = pr.user.login;
    avatarUrl = pr.user.avatar_url || "";
    prNumber = String(pr.number);
    prUrl = pr.html_url;

    if (token) {
      try {
        const userInfo = await githubRequest(
          `https://api.github.com/users/${handle}`,
          token
        );
        if (userInfo.name) name = userInfo.name;
        if (userInfo.avatar_url) avatarUrl = userInfo.avatar_url;
        if (isUsableEmail(userInfo.email)) recipientEmail = userInfo.email;
      } catch (err) {
        console.log(`Could not fetch user profile: ${err.message}`);
      }

      if (!isUsableEmail(recipientEmail)) {
        try {
          const commits = await githubRequest(
            `https://api.github.com/repos/${repo}/pulls/${pr.number}/commits`,
            token
          );
          for (const entry of commits) {
            const candidate = entry?.commit?.author?.email;
            if (isUsableEmail(candidate)) {
              recipientEmail = candidate;
              break;
            }
          }
        } catch (err) {
          console.log(`Could not fetch PR commits: ${err.message}`);
        }
      }
    }

    const detectedScene = detectSceneFromDiff(pr.base?.sha, pr.head?.sha);
    scene =
      detectedScene ||
      toPascalCase(
        pr.head?.ref?.replace(/^feat\/|^fix\//, "") || `PR-${pr.number}`
      );
    role = detectRoleFromRegistry(scene);
  } else {
    if (!recipientEmail) recipientEmail = smtpUser || "";
    if (token && handle) {
      try {
        const userInfo = await githubRequest(
          `https://api.github.com/users/${handle}`,
          token
        );
        if (userInfo.avatar_url) avatarUrl = userInfo.avatar_url;
      } catch {
        avatarUrl = "";
      }
    }
  }

  const outDir = path.resolve("out-card");
  mkdirSync(outDir, { recursive: true });

  const baseName = `velo-motions-${handle}-pr-${prNumber}`;
  const filename = `${baseName}.png`;
  const svgFilename = `${baseName}.svg`;
  const svgPath = path.join(outDir, svgFilename);
  const pngPath = path.join(outDir, filename);
  const pngUrl = `https://raw.githubusercontent.com/${repo}/contributor-cards/cards/${filename}`;
  const svgUrl = `https://raw.githubusercontent.com/${repo}/contributor-cards/cards/${svgFilename}`;

  let pngBuffer;
  if (mode === "generate" || mode === "all") {
    const avatarDataUri = await fetchAvatarDataUri(avatarUrl);
    const dateLabel = new Date().toISOString().slice(0, 10);
    const svg = buildCardSvg({
      name,
      handle,
      scene,
      role,
      prNumber,
      dateLabel,
      avatarDataUri,
    });
    writeFileSync(svgPath, svg, "utf8");
    const resvg = new Resvg(svg, { fitTo: { mode: "width", value: 1280 } });
    pngBuffer = resvg.render().asPng();
    writeFileSync(pngPath, pngBuffer);
    console.log(`Generated card files: ${svgPath} and ${pngPath}`);
    if (mode === "generate") return;
  } else {
    pngBuffer = readFileSync(pngPath);
  }

  if (!isManualTest && token && eventData.pull_request) {
    const commentBody = [
      `### Thanks for contributing, @${handle}!`,
      "",
      `Your PR **#${prNumber}** (**${scene}** · \`${role}\`) is now merged into \`main\`.`,
      "",
      `![Velo Motions Contributor Card](${pngUrl})`,
      "",
      `- **Download card:** [PNG (1280×720)](${pngUrl}) · [SVG](${svgUrl})`,
      `- **Live templates:** https://velo-motions.vercel.app/templates`,
      `- **Merged PR:** ${prUrl}`,
      "",
      "Add it to your GitHub profile `README.md` or portfolio:",
      "",
      "```md",
      `[![Velo Motions Contributor](${svgUrl})](${prUrl})`,
      "```",
    ].join("\n");

    try {
      await githubRequest(
        `https://api.github.com/repos/${repo}/issues/${prNumber}/comments`,
        token,
        {
          method: "POST",
          body: JSON.stringify({ body: commentBody }),
        }
      );
      console.log(`Posted thank-you comment on PR #${prNumber}.`);
    } catch (err) {
      console.log(`Could not post PR comment: ${err.message}`);
    }
  }

  if (!smtpUser || !smtpPass) {
    console.log("SMTP_USER or SMTP_PASS secret is not set. Skipping email send.");
    return;
  }

  if (!isUsableEmail(recipientEmail)) {
    console.log(`No usable non-noreply email found for @${handle}. Skipping email send.`);
    return;
  }

  const firstName = name.trim().split(/\s+/)[0] || handle;
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  await transporter.sendMail({
    from: `"Velo Motions" <${smtpUser}>`,
    to: recipientEmail,
    subject: `Thank you for contributing ${scene} (PR #${prNumber}) — Velo Motions`,
    html: buildEmailHtml({
      firstName,
      handle,
      scene,
      role,
      prNumber,
      prUrl,
      filename,
      pngUrl,
      svgUrl,
    }),
    attachments: [
      {
        filename,
        content: pngBuffer,
        contentType: "image/png",
        contentDisposition: "attachment",
      },
    ],
  });

  console.log(`Sent contributor card email to ${recipientEmail}.`);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
