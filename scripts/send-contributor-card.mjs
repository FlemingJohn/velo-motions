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

const buildCardSvg = ({ name, handle, scene, role, prNumber, dateLabel }) => {
  const safeName = escapeXml(name);
  const safeHandle = escapeXml(handle.replace(/^@/, ""));
  const safeScene = escapeXml(scene);
  const safeRole = escapeXml(role.toUpperCase());
  const safePr = escapeXml(String(prNumber).replace(/^#/, ""));
  const safeDate = escapeXml(dateLabel);
  const initials = escapeXml(getInitials(name || handle));

  return `<svg width="1280" height="680" viewBox="0 0 640 340" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cBg" x1="0" y1="0" x2="640" y2="340" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#151515" />
      <stop offset="55%" stop-color="#181818" />
      <stop offset="100%" stop-color="#19211a" />
    </linearGradient>
    <radialGradient id="cGlow" cx="540" cy="70" r="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#56a065" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#181818" stop-opacity="0" />
    </radialGradient>
    <pattern id="cGrid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2c2c2c" stroke-width="0.6" opacity="0.55" />
    </pattern>
  </defs>
  <rect width="640" height="340" fill="url(#cBg)" />
  <rect width="640" height="340" fill="url(#cGrid)" />
  <rect width="640" height="340" fill="url(#cGlow)" />
  <rect x="16" y="16" width="608" height="308" rx="10" stroke="#2c2c2c" stroke-width="1" />
  <line x1="16" y1="258" x2="624" y2="258" stroke="#2c2c2c" stroke-width="1" />
  <g transform="translate(38, 38)">
    <rect x="0" y="2" width="24" height="20" rx="5" fill="#181818" stroke="#52525b" stroke-width="1.2" />
    <path d="M4 15.5C7.5 15.5 8.8 7.5 12 7.5C15.2 7.5 16.5 15.5 20 9.5" stroke="#9dcd8f" stroke-width="1.4" stroke-linecap="round" />
    <circle cx="20" cy="9.5" r="1.7" fill="#9dcd8f" />
    <text x="34" y="16.5" fill="#f5f5f5" font-family="DejaVu Sans, Arial, sans-serif" font-size="14" font-weight="400">Velo Motions</text>
  </g>
  <g>
    <rect x="444" y="38" width="158" height="24" rx="12" fill="#20221f" stroke="#2c2c2c" stroke-width="1" />
    <circle cx="460" cy="50" r="3" fill="#9dcd8f" />
    <text x="470" y="54" fill="#9dcd8f" font-family="DejaVu Sans Mono, monospace" font-size="10.5" letter-spacing="0.6">CONTRIBUTOR CARD</text>
  </g>
  <g transform="translate(38, 102)">
    <circle cx="34" cy="34" r="34" fill="#20221f" stroke="#56a065" stroke-width="1.4" />
    <text x="34" y="42" text-anchor="middle" fill="#9dcd8f" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" font-weight="600">${initials}</text>
    <text x="86" y="28" fill="#f5f5f5" font-family="DejaVu Sans, Arial, sans-serif" font-size="25" font-weight="400">${safeName}</text>
    <text x="86" y="52" fill="#9ca3af" font-family="DejaVu Sans Mono, monospace" font-size="12.5">@${safeHandle} · PR #${safePr} merged</text>
  </g>
  <g transform="translate(38, 196)">
    <rect x="0" y="0" width="230" height="36" rx="8" fill="#20221f" stroke="#2c2c2c" stroke-width="1" />
    <text x="14" y="22" fill="#9ca3af" font-family="DejaVu Sans Mono, monospace" font-size="11.5">SCENE</text>
    <text x="64" y="22" fill="#9dcd8f" font-family="DejaVu Sans Mono, monospace" font-size="11.5">${safeScene}</text>
    <rect x="242" y="0" width="132" height="36" rx="8" fill="#20221f" stroke="#2c2c2c" stroke-width="1" />
    <text x="308" y="22" text-anchor="middle" fill="#f5f5f5" font-family="DejaVu Sans Mono, monospace" font-size="11.5">${safeRole}</text>
  </g>
  <path d="M 412 224 C 468 224, 496 178, 540 194 C 566 203, 586 174, 608 180" stroke="#56a065" stroke-width="1.6" fill="none" opacity="0.8" />
  <circle cx="540" cy="194" r="3.5" fill="#9dcd8f" />
  <circle cx="540" cy="194" r="9" stroke="#9dcd8f" stroke-opacity="0.3" stroke-width="1" />
  <text x="38" y="294" fill="#9ca3af" font-family="DejaVu Sans Mono, monospace" font-size="11">${safeDate}</text>
  <text x="602" y="294" text-anchor="end" fill="#6b7280" font-family="DejaVu Sans Mono, monospace" font-size="11">velo-motions.vercel.app</text>
</svg>`;
};

const buildEmailHtml = ({ firstName, scene, prNumber, prUrl }) => {
  const safeFirstName = escapeXml(firstName);
  const safeScene = escapeXml(scene);
  const safePr = escapeXml(String(prNumber).replace(/^#/, ""));
  const safePrUrl = escapeXml(prUrl);

  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#121212;font-family:Arial,Helvetica,sans-serif;color:#f5f5f5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#181818;border:1px solid #2c2c2c;border-radius:10px;overflow:hidden;">
          <tr>
            <td style="padding:18px 24px;border-bottom:1px solid #2c2c2c;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-size:15px;color:#f5f5f5;font-weight:400;">Velo Motions</td>
                  <td align="right">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#20221f;border:1px solid #2c2c2c;font-family:monospace;font-size:11px;color:#9dcd8f;">MERGED</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 24px 20px;">
              <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#9dcd8f;">Contributor Recognition</p>
              <h1 style="margin:0 0 14px;font-size:24px;font-weight:400;line-height:1.25;color:#f5f5f5;">Thanks for shipping <span style="color:#9dcd8f;">${safeScene}</span>, ${safeFirstName}.</h1>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#9ca3af;">Your pull request <strong style="color:#f5f5f5;">#${safePr}</strong> has been merged into <code style="color:#9dcd8f;">main</code>. Here is your shareable contributor card — attached as a high-res PNG for LinkedIn, X, your resume, or your portfolio.</p>
              <img src="cid:contributor-card" alt="Velo Motions contributor card" width="552" style="width:100%;height:auto;display:block;border-radius:8px;border:1px solid #2c2c2c;margin-bottom:22px;" />
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="https://velo-motions.vercel.app/templates" style="display:inline-block;padding:11px 20px;border-radius:999px;background-color:#ffffff;color:#181818;font-size:12px;font-weight:600;text-decoration:none;">View Live Templates</a>
                  </td>
                  <td>
                    <a href="${safePrUrl}" style="display:inline-block;padding:10px 20px;border-radius:999px;border:1px solid #3a3a3a;color:#f5f5f5;font-size:12px;font-weight:600;text-decoration:none;">Open Merged PR #${safePr}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px;background-color:#1b1b1b;border-top:1px solid #2c2c2c;font-size:12px;line-height:1.5;color:#6b7280;">
              Sent automatically when your PR merged into <span style="color:#9ca3af;">FlemingJohn/velo-motions</span>.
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

  if (!isManualTest && eventData.pull_request) {
    const pr = eventData.pull_request;
    if (!pr.merged) {
      console.log("PR was closed without merging. Skipping.");
      return;
    }

    handle = pr.user.login;
    name = pr.user.login;
    prNumber = String(pr.number);
    prUrl = pr.html_url;

    if (token) {
      try {
        const userInfo = await githubRequest(
          `https://api.github.com/users/${handle}`,
          token
        );
        if (userInfo.name) name = userInfo.name;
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
    scene = detectedScene || toPascalCase(pr.head?.ref?.replace(/^feat\/|^fix\//, "") || `PR-${pr.number}`);
    role = detectRoleFromRegistry(scene);
  } else if (isManualTest && !recipientEmail) {
    recipientEmail = smtpUser || "";
  }

  const dateLabel = new Date().toISOString().slice(0, 10);
  const svg = buildCardSvg({ name, handle, scene, role, prNumber, dateLabel });
  const outDir = path.resolve("out-card");
  mkdirSync(outDir, { recursive: true });

  const svgPath = path.join(outDir, `contributor-${handle}-pr-${prNumber}.svg`);
  const pngPath = path.join(outDir, `contributor-${handle}-pr-${prNumber}.png`);

  writeFileSync(svgPath, svg, "utf8");
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: 1280 } });
  const pngBuffer = resvg.render().asPng();
  writeFileSync(pngPath, pngBuffer);
  console.log(`Generated card files: ${svgPath} and ${pngPath}`);

  if (!isManualTest && token && eventData.pull_request) {
    const commentBody = [
      `### Thanks for contributing, @${handle}!`,
      "",
      `Your PR **#${prNumber}** (**${scene}** · \`${role}\`) is now merged into \`main\`.`,
      "",
      `- Live templates: https://velo-motions.vercel.app/templates`,
      `- Merged PR: ${prUrl}`,
      "",
      "If a public email is attached to your GitHub profile or commits, your shareable PNG contributor card has also been sent to your inbox.",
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
    subject: `Your PR #${prNumber} is live in Velo Motions — thank you, ${firstName}`,
    html: buildEmailHtml({ firstName, scene, prNumber, prUrl }),
    attachments: [
      {
        filename: `velo-motions-${handle}-pr-${prNumber}.png`,
        content: pngBuffer,
        cid: "contributor-card",
      },
    ],
  });

  console.log(`Sent contributor card email to ${recipientEmail}.`);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
