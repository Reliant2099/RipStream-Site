"use strict";
const release = "https://github.com/Reliant2099/RipStream/releases/download/";
const builds = [
  {
    "id": "windows",
    "name": "Windows",
    "title": "RipStream for Windows",
    "description": "Back up videos and playlists, trim a clip or save MP3 audio. A successful download clears the link for your next paste. Stopped and failed downloads keep it for retry.",
    "steps": [
      "Verify the EXE before running it. This preview is unsigned and requires .NET Framework 4.8. Keep your previous copy until you’ve tried the new one.",
      "Close RipStream and open <strong>RipStream-Setup-1.6.5-x64.exe</strong>. Review the tool downloads (up to 188 MB from their publishers), then choose <strong>Install</strong> while connected to the internet.",
      "Open <strong>RipStream</strong> from Start. Choose <strong>From link → Paste</strong>, then <strong>Download MP4</strong> or <strong>Download MP3</strong>. Try <a href=\"manual.html#first\">the offline sample</a> under <strong>From file</strong>."
    ],
    "format": "EXE",
    "version": "1.6.5 · Windows 10/11 x64 · 5.6 MB",
    "badge": "Preview",
    "tag": "windows-2026.12.15-r3",
    "filename": "RipStream-Setup-1.6.5-x64.exe",
    "sha256": "340032c95863fdddefe90cf1e2c516e7849db9dcc0ef8ba6a2ca0884c451325a"
  },
  {
    "id": "macos",
    "name": "macOS",
    "tag": "macos-0.2.1",
    "version": "0.2.1 · macOS 13+ · Apple silicon and Intel · 572 KB",
    "title": "RipStream for Mac",
    "description": "Export a recording on your Mac as M4A audio or MP4 video. This preview works with local files only.",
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
    "title": "RipStream for Android",
    "description": "Share a public video from an app or paste a link. RipStream helps you find the right Reel link and clears the field after each successful single download.",
    "steps": [
      "Download the signed APK on your Android phone. Check its SHA-256 before opening it in <strong>Files</strong>.",
      "Choose <strong>Install</strong> or <strong>Update</strong> over a matching 0.4 or 0.5 beta. If the signatures conflict, keep your existing app and its history.",
      "Share a public video link with RipStream. Choose <strong>Video</strong> or <strong>Audio</strong> and start the download. Find the result in <strong>Downloads/RipStream</strong>."
    ],
    "tag": "android-0.5.2",
    "format": "APK",
    "badge": "Preview",
    "version": "0.5.2 · Android 10+ · ARM64 · 28.6 MB",
    "filename": "RipStream-Android-0.5.2-arm64.apk",
    "sha256": "de4fe75b838cbfc9a766fc5c3acce70c914a5aebae127a4c56e022ce3fe9c111"
  },
  {
    "id": "extension",
    "name": "Extension",
    "tag": "browser-1.1.1",
    "version": "1.1.1 · Requires RipStream for Windows · 49 KB",
    "title": "Open in RipStream",
    "description": "Send a video or playlist from Brave, Chrome, Edge, or Firefox to RipStream for Windows. Review the link before you download.",
    "format": "ZIP",
    "steps": [
      "In RipStream for Windows, press <strong>F1</strong> and enable browser links. Extract the ZIP to a permanent folder.",
      "In Chromium browsers, open Extensions, enable <strong>Developer mode</strong> and <strong>Load unpacked</strong> from the <strong>Brave</strong> folder. For Firefox 140+, go to <code>about:debugging#/runtime/this-firefox</code> and load <strong>Firefox/manifest.json</strong> as a temporary add-on after each restart.",
      "On a supported video page, choose <strong>Open in RipStream</strong>. Confirm the prompt and review the link in Windows."
    ],
    "filename": "RipStream-Browser-1.1.1.zip",
    "sha256": "94246b36529af33d9cb47db9c52950011888b8bc4e08f508870f27c04301fffe"
  },
  {
    "id": "linux",
    "name": "Linux",
    "tag": "linux-0.1.0",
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
  }
];

const $ = selector => document.querySelector(selector);
const tabs = builds.map((build, i) => {
  const tab = document.createElement("button");
  tab.id = "tab-" + build.id;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", "panel");
  tab.innerHTML = `<svg aria-hidden="true"><use href="#icon-${build.id}"/></svg>
    <span>${build.name}</span>`;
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
  $("#title").textContent = build.title;
  $("#description").textContent = build.description;
  const sourceOnly = Boolean(build.guide);
  $("#version").textContent = sourceOnly ? "Source only · " + build.requirements :
    (build.badge ? build.badge + " · " : "") + "Version " + build.version;
  $("#download").href = build.guide || release + build.tag + "/" + build.filename;
  $("#download use").setAttribute("href", sourceOnly ? "#arrow" : "#save");
  $("#download span").textContent = sourceOnly ? "View build guide" : "Download " + build.format;
  $("#hash").textContent = build.sha256 || "";
  $("#release-links").hidden = sourceOnly;
  if (!sourceOnly) {
    const android = build.id === "android";
    const path = android ? "releases/tag/" : "tree/";
    $("#release-source").href = "https://github.com/Reliant2099/RipStream/" + path + build.tag;
    $("#release-source").textContent = android ? "Android source packages" : "Source code";
  }
  $(".verify").open = false;
  $(".verify").hidden = sourceOnly;
  $("#setup h3").textContent = sourceOnly ? "Build from source" : "Setup";
  $("#setup ol").innerHTML = build.steps.map(text => "<li><div>" + text + "</div></li>").join("");
  if (updateURL) history.replaceState(null, "", "#" + build.id);
}

function followLink() {
  const hash = location.hash.slice(1);
  const index = builds.findIndex(item => item.id === hash);
  if (index >= 0) {
    choose(index, false);
    $("#downloads").scrollIntoView();
  } else {
    const answer = document.getElementById(hash);
    if (answer?.matches("#faq details")) {
      answer.open = true;
      answer.scrollIntoView();
    }
  }
}
choose(0, false);
followLink();
window.addEventListener("hashchange", followLink);
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener("click", () => {
    if (link.hash === location.hash) followLink();
  });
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
  const answer = document.getElementById(location.hash.slice(1));
  const fragment = location.hash === "#" + device || answer?.matches("#faq details[open]") ? location.hash : "";
  copy("https://reliant2099.github.io/RipStream-Site/" + fragment, "Public page link copied");
};
$("#copy").onclick = () => copy(builds[selected].sha256, "SHA-256 copied");

const gallery = [
  ["Windows", "windows.png?v=165", "From link selected with Download MP4 ready and MP3 audio available"],
  ["Android", "android.png?v=052", "Paste a public video link and choose Video or Audio on Android"],
  ["Browser extension", "popup.png?v=111", "Choose the current video or its playlist"],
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
