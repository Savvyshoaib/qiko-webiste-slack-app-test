import { config, installUrl } from "./config";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderInstallSuccessHtml(redirectUrl: string): string {
  const safeHref = esc(redirectUrl);
  const safeUrlJs = JSON.stringify(redirectUrl);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="refresh" content="5;url=${safeHref}" />
  <title>Qikobot installed</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: Inter, system-ui, sans-serif; background: #05070a; color: #f1f5f9; min-height: 100vh; margin: 0; display: flex; align-items: center; justify-content: center; padding: 24px;
      background-image: radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,.35), transparent 55%); }
    .box { max-width: 480px; padding: 32px; border-radius: 16px; border: 1px solid rgba(148,163,184,.12); background: rgba(15,23,42,.55); }
    h1 { font-size: 1.5rem; margin-bottom: 12px; background: linear-gradient(135deg, #6366f1, #22d3ee); -webkit-background-clip: text; background-clip: text; color: transparent; }
    p { color: #94a3b8; line-height: 1.6; margin: 0 0 12px; }
    code { background: rgba(30,41,59,.8); padding: 2px 8px; border-radius: 6px; font-size: 0.9em; color: #e2e8f0; }
    strong { color: #f1f5f9; }
    .redirect { margin-top: 20px; padding-top: 18px; border-top: 1px solid rgba(148,163,184,.12); }
    .countdown { color: #22d3ee; font-weight: 600; }
    .btn-open {
      display: inline-block; margin-top: 14px; padding: 12px 22px; border-radius: 999px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6 42%, #22d3ee);
      color: #05070a; font-weight: 700; text-decoration: none; font-size: 0.95rem;
    }
    .btn-open:hover { opacity: 0.92; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Qikobot installed</h1>
    <p>In Slack: <strong>Apps</strong> → <strong>Qikobot</strong> → <strong>Messages</strong> tab to chat.</p>
    <p>Run <code>/qiko-login</code> once, then mention <code>@Qikobot</code> in channels (<code>/invite @Qikobot</code> first).</p>
    <p style="font-size:0.85rem">Use the same password as the Qiko web app (check for typos).</p>
    <div class="redirect">
      <p>Opening Slack in <span class="countdown" id="countdown">5</span> seconds…</p>
      <a class="btn-open" href="${safeHref}">Open Slack now</a>
    </div>
  </div>
  <script>
    (function () {
      var url = ${safeUrlJs};
      var left = 5;
      var el = document.getElementById("countdown");
      var tick = setInterval(function () {
        left -= 1;
        if (el) el.textContent = String(left);
        if (left <= 0) {
          clearInterval(tick);
          window.location.replace(url);
        }
      }, 1000);
    })();
  </script>
</body>
</html>`;
}

export function renderInstallFailureHtml(): string {
  const install = esc(installUrl());
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Install failed</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet" />
  <style>
    body { font-family: Inter, system-ui, sans-serif; background: #05070a; color: #f1f5f9; min-height: 100vh; margin: 0; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .box { max-width: 480px; padding: 32px; border-radius: 16px; border: 1px solid rgba(239,68,68,.25); background: rgba(15,23,42,.55); }
    h1 { color: #fecaca; font-size: 1.35rem; margin-bottom: 12px; }
    p { color: #94a3b8; line-height: 1.6; }
    a { color: #22d3ee; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Install failed</h1>
    <p>Try again from <a href="${install}">Add to Slack</a> (do not use the OAuth redirect URL alone).</p>
    <p style="margin-top:12px"><a href="${esc(config.appUrl)}/slack-app">Back to Qikobot</a></p>
  </div>
</body>
</html>`;
}
