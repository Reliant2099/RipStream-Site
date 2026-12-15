"use strict";

// The files are private GitHub assets. Only the release metadata belongs here.
const release = "https://github.com/Reliant2099/RipStream-Testers/releases/download/preview-1/";
const builds = [
  {
    "id": "windows",
    "name": "Windows",
    "version": "1.6.1 · Windows 10 or 11 x64 · 166 MB",
    "title": "RipStream for Windows",
    "description": "Trim clips, convert recordings to MP4 or MP3, or save a copy to your Jellyfin library folder.",
    "format": "ZIP",
    "steps": [
      "Extract the entire ZIP to a new folder. Keep the tools and DLLs together.",
      "Close other copies and run <strong>RipStream.exe</strong>. This unsigned test build needs .NET Framework 4.8.",
      "Choose <strong>Local file</strong> and open <strong>Samples → Sample clip.mp4</strong>. Select MP3 and convert the five-second tone."
    ],
    "filename": "RipStream-Windows-x64-2026-12-14-r3.zip",
    "sha256": "ba483c7eaa3f5733cde97098237c439a353c5922947349912c4f78bd151bf20c"
  },
  {
    "id": "macos",
    "name": "macOS",
    "version": "0.2.1 · macOS 13+ · Apple silicon and Intel · 572 KB",
    "title": "RipStream for Mac",
    "description": "Turn a local recording into M4A audio or an MP4 video. Export to a new filename to keep the original.",
    "format": "DMG",
    "steps": [
      "Open the DMG and drag <strong>RipStream</strong> to <strong>Applications</strong>. Eject the disk image.",
      "Open the installed copy. This test build lacks notarization. See <a href=\"https://support.apple.com/en-us/102445\">Apple’s guidance</a> if blocked. Stop for malware or damage warnings.",
      "Click <strong>Choose File</strong>, select M4A or MP4, then <strong>Export</strong>. Play your new file in QuickTime."
    ],
    "filename": "RipStream-macOS-0.2.1-universal.dmg",
    "sha256": "ae0f0f59ff5866221dcdbc2a69db863fc22192f2d80dbf40596ae3cd2bf654a4"
  },
  {
    "id": "android",
    "name": "Android",
    "version": "0.4 · Android 10+ · ARM64 · 54 MB",
    "title": "RipStream for Android",
    "description": "Import your own uploads or share a supported video link to your phone. Start with a fresh install.",
    "format": "APK",
    "steps": [
      "Open the APK in <strong>Files</strong> and tap <strong>Install</strong>. Keep Play Protect on. Allow installs from Files only for this installation.",
      "This test signature differs from 0.3. If there’s a conflict, keep the old app to protect its history.",
      "In <strong>My uploads</strong>, select a short video you own. Check <strong>Downloads → RipStream</strong>. Some 16 KB page-size devices may have trouble converting."
    ],
    "filename": "RipStream-Android-0.4-arm64.apk",
    "sha256": "58c9394f85e5dc8193b32b6771d0dba1285e9684ebb976d6763b27b5651385d7"
  },
  {
    "id": "extension",
    "name": "Extension",
    "version": "1.1.0 · Requires RipStream for Windows · 48 KB",
    "title": "Open in RipStream",
    "description": "Send a supported page to the Windows app from Brave, Chrome, Edge or Firefox. The extension is also in the Windows ZIP.",
    "format": "ZIP",
    "steps": [
      "In RipStream for Windows, press <strong>F1</strong> and enable browser links. Extract the ZIP to a permanent folder.",
      "In Chromium browsers, open Extensions, enable <strong>Developer mode</strong> and <strong>Load unpacked</strong> from the <strong>Brave</strong> folder. For Firefox 140+, go to <code>about:debugging#/runtime/this-firefox</code> and load <strong>Firefox/manifest.json</strong> as a temporary add-on after each restart.",
      "On a supported video page, choose <strong>Open in RipStream</strong>. Confirm the prompt and review the link in Windows."
    ],
    "filename": "RipStream-Browser-1.1.0.zip",
    "sha256": "1acc7988828f64de8bcf36e1a1e758924dcc2e6bee6740790ecd31dc022abe7f"
  },
  {
    "id": "linux",
    "name": "Linux",
    "version": "0.1.0 · Ubuntu 24.04 LTS · x86-64 · 16 KB",
    "title": "RipStream for Linux",
    "description": "Convert a local recording to MP3 audio or MP4 video with a native GTK desktop app. This preview uses FFmpeg.",
    "format": "DEB",
    "steps": [
      "Open a terminal in your download folder. Install the package and dependencies.<code class=\"block\">sudo apt install ./RipStream-Linux-0.1.0-amd64.deb</code>",
      "Launch <strong>RipStream</strong> from Applications and choose a local file. Select MP3 or MP4.",
      "Save to a new name in your home folder. Use a drive that supports hard links. Convert, then choose <strong>Open folder</strong>."
    ],
    "badge": "Preview",
    "filename": "RipStream-Linux-0.1.0-amd64.deb",
    "sha256": "c37b48e8acee88f2150d531c61de5629d3277b3922a48ecdc1feb8265975d2b7"
  },
  {
    "id": "docker",
    "name": "Docker",
    "version": "0.1.0 · Linux · Docker Compose v2 · 74 KB",
    "title": "Docker for Jellyfin",
    "description": "Try an optional worker that saves authorized public uploads to a folder Jellyfin can scan. This experimental kit starts empty, with cleanup off.",
    "format": "test ZIP",
    "steps": [
      "Extract to a fresh folder away from live media. Open <strong>START HERE.txt</strong> and follow <strong>First check on Linux</strong> to set folder permissions and verify all mounts.",
      "Build with <code>docker compose build</code>. Check the empty configuration.<code class=\"block\">docker compose run --rm --no-deps ripstream --check</code>",
      "Look for <strong>Validated 0 subscriptions</strong> and stop there. You don’t need a Jellyfin server or credentials for this check."
    ],
    "badge": "Experimental",
    "filename": "RipStream-Docker-0.1.0-experimental.zip",
    "sha256": "3ab754af4c8bbf0271e38187248d5dee07514468d48a88022de904b72c5b12f4"
  }
];

const $ = selector => document.querySelector(selector);
const tabs = builds.map((build, i) => {
  const tab = document.createElement("button");
  tab.id = "tab-" + build.id;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", "panel");
  tab.innerHTML = `<svg aria-hidden="true"><use href="#icon-${build.id}"/></svg>
    <span>${build.name}</span>${build.badge ? "<small>" + build.badge + "</small>" : ""}`;
  tab.addEventListener("click", () => choose(i));
  tab.addEventListener("keydown", event => {
    const keys = {ArrowRight: i+1, ArrowLeft: i-1, Home: 0, End: builds.length-1};
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault();
      const next = (keys[event.key] + builds.length) % builds.length;
      choose(next);
      tabs[next].focus();
    }
  });
  $("#tabs").append(tab);
  return tab;
});

let selected = 0;
function choose(index, updateURL = true) {
  const build = builds[index];
  selected = index;
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", i === index);
    tab.tabIndex = i === index ? 0 : -1;
  });
  $("#panel").setAttribute("aria-labelledby", tabs[index].id);
  $("#platform-icon").setAttribute("href", "#icon-" + build.id);
  $("#title").textContent = build.title;
  $("#description").textContent = build.description;
  $("#version").textContent = "Version " + build.version;
  $("#download").href = release + build.filename;
  $("#download span").textContent = "Download " + build.format;
  $("#hash").textContent = build.sha256;
  $(".verify").open = false;
  $("#setup ol").innerHTML = build.steps.map(text => "<li><div>" + text + "</div></li>").join("");
  if (updateURL) history.replaceState(null, "", "#" + build.id);
}

function followLink() {
  const hash = location.hash.slice(1);
  const index = builds.findIndex(item => item.id === hash);
  if (index >= 0) {
    choose(index, false);
    $("#downloads").scrollIntoView();
  } else if (hash === "access" || hash === "checksums") {
    const details = document.getElementById(hash);
    details.open = true;
    details.scrollIntoView();
  }
}
choose(0, false);
followLink();
window.addEventListener("hashchange", followLink);
for (const link of document.querySelectorAll('a[href="#access"], a[href="#checksums"]')) {
  link.onclick = () => { document.querySelector(link.hash).open = true; };
}

let clearMessage;
async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    $("#status").textContent = message;
    clearTimeout(clearMessage);
    clearMessage = setTimeout(() => { $("#status").textContent = ""; }, 3000);
  } catch {
    window.prompt("Copy this text", text);
  }
}

$("#share").onclick = () => {
  const device = builds[selected].id;
  const fragment = location.hash === "#" + device ? "#" + device : "";
  copy("https://reliant2099.github.io/RipStream-Site/" + fragment, "Public page link copied");
};
$("#copy").onclick = () => copy(builds[selected].sha256, "SHA-256 copied");

const gallery = [
  ["Windows", "windows.png", "Sample Windows conversion screen with MP4 selected"],
  ["Android", "android.png", "One video and output format selection on Android"],
  ["Browser extension", "popup.png", "Choose the current video or its playlist"],
  ["Linux preview", "linux.png", "GTK converter with local file and MP3 or MP4 export"]
];
let current = 0;
function showSlide(i) {
  current = (i + gallery.length) % gallery.length;
  const [label, image, description] = gallery[current];
  $("#caption").textContent = label;
  $("#slide").src = image;
  $("#slide").alt = description;
  $("#counter").textContent = (current + 1) + " / " + gallery.length;
}
const modal = $("dialog");
$("#screens").onclick = () => {showSlide(0); modal.showModal();};
$("#previous").onclick = () => showSlide(current - 1);
$("#next").onclick = () => showSlide(current + 1);
$("#close").onclick = () => modal.close();
modal.onkeydown = event => {
  if (event.key === "ArrowLeft") showSlide(current - 1);
  if (event.key === "ArrowRight") showSlide(current + 1);
};
modal.onclick = event => {
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
};

// The mark's equalizer continues behind the two screenshots.
const wave = $("#wave");
for (let i = 0; i < 111; ++i) {
  const x = i * 9;
  const y = 385 - 268 / (1 + Math.exp(-(x - 515) / 92));
  const amplitude = 22 + 50 * Math.sin(i * .137) ** 2 + 42 * Math.sin(i * .079) ** 2;
  const h = amplitude * (.58 + .42 * Math.abs(Math.sin(i * 2.08 + .3)));
  const line = document.createElementNS(wave.namespaceURI, "line");
  line.setAttribute("x1", x);
  line.setAttribute("x2", x);
  line.setAttribute("y1", y - h);
  line.setAttribute("y2", y + h);
  const t = Math.min(1, Math.max(0, (x % 620 - (x < 620 ? 0 : 80)) / 235));
  line.setAttribute("stroke", `rgb(${111 + t * 87},${245 - t * 96},${194 + t * 60})`);
  line.setAttribute("opacity", Math.min(.97, .12 + i / 6));
  wave.append(line);
}
