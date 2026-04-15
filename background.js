// ============================================================
// BACKGROUND SERVICE WORKER
// ============================================================

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "translate-to-korean",
    title: "🇰🇷 Traduire en coréen",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "translate-to-korean") return;

  const text = info.selectionText.trim();
  if (!text || !tab?.id) return;

  let korean = null;
  let romanization = null;
  let errorMsg = null;

  try {
    // Un seul appel API — la romanisation est calculée localement
    const url =
      "https://translate.googleapis.com/translate_a/single" +
      "?client=gtx&sl=auto&tl=ko&dt=t&q=" +
      encodeURIComponent(text);

    const resp = await fetch(url);
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const data = await resp.json();

    korean = data[0].map(seg => seg[0]).join("");
    romanization = romanizeKorean(korean);
  } catch (err) {
    errorMsg = "Traduction impossible (" + err.message + ")";
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: showKoreanToast,
      args: [text, korean, romanization, errorMsg],
    });
  } catch (e) {
    console.warn("[Korean Learner] Impossible d'injecter :", e.message);
  }
});

// ============================================================
// ROMANISATION CORÉENNE (Revised Romanization)
// Calcul local via la formule Unicode des syllabes hangul.
// Chaque syllabe U+AC00–U+D7A3 = (init×21 + voyelle)×28 + finale
// ============================================================
function romanizeKorean(text) {
  const INIT = [
    'g','kk','n','d','tt','r','m','b','pp',
    's','ss','','j','jj','ch','k','t','p','h'
  ];
  const VOWEL = [
    'a','ae','ya','yae','eo','e','yeo','ye',
    'o','wa','wae','oe','yo',
    'u','wo','we','wi','yu','eu','ui','i'
  ];
  const FINAL = [
    '','k','k','k','n','n','n','t',
    'l','l','lm','l','l','l','l','l',
    'm','p','p','t','t','ng','t','t','k','t','p','t'
  ];

  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const offset = code - 0xAC00;
      out += INIT[Math.floor(offset / 588)]
           + VOWEL[Math.floor(offset / 28) % 21]
           + FINAL[offset % 28];
    } else {
      out += ch; // espaces, chiffres, ponctuation → inchangés
    }
  }
  return out;
}

// ============================================================
// FONCTION INJECTÉE DANS LA PAGE
// 100 % autonome. Utilise l'API Web Speech native (pas de fetch).
// ============================================================
function showKoreanToast(original, korean, romanization, errorMsg) {
  const TOAST_ID = "kr-learn-toast";
  const STYLE_ID = "kr-learn-styles";

  const old = document.getElementById(TOAST_ID);
  if (old) old.remove();

  if (!document.getElementById(STYLE_ID)) {
    const s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent =
      "@keyframes kr-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}" +
      "@keyframes kr-out{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(10px)}}";
    document.head.appendChild(s);
  }

  const toast = document.createElement("div");
  toast.id = TOAST_ID;
  Object.assign(toast.style, {
    position:     "fixed",
    bottom:       "24px",
    right:        "24px",
    background:   "white",
    borderRadius: "14px",
    padding:      "14px 16px 16px",
    boxShadow:    "0 8px 32px rgba(0,0,0,0.18),0 2px 8px rgba(0,0,0,0.08)",
    zIndex:       "2147483647",
    maxWidth:     "300px",
    minWidth:     "210px",
    fontFamily:   "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
    animation:    "kr-in 0.25s ease forwards",
    borderTop:    "3px solid #667eea",
    boxSizing:    "border-box",
  });

  function dismiss() {
    clearTimeout(toast._timer);
    toast.style.animation = "kr-out 0.28s ease forwards";
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 280);
  }

  // ── En-tête ────────────────────────────────────────────────
  const header = document.createElement("div");
  Object.assign(header.style, {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", marginBottom: "8px",
  });

  const badge = document.createElement("span");
  Object.assign(badge.style, { fontSize: "11px", fontWeight: "600", color: "#667eea" });
  badge.textContent = "🇰🇷 Traduction en coréen";

  const closeBtn = document.createElement("button");
  Object.assign(closeBtn.style, {
    background: "none", border: "none", cursor: "pointer",
    fontSize: "18px", color: "#bbb", padding: "0 0 0 8px", lineHeight: "1",
  });
  closeBtn.textContent = "×";
  closeBtn.onclick = dismiss;

  header.appendChild(badge);
  header.appendChild(closeBtn);
  toast.appendChild(header);

  // ── Contenu ────────────────────────────────────────────────
  if (errorMsg) {
    const err = document.createElement("div");
    Object.assign(err.style, { fontSize: "13px", color: "#c62828", marginTop: "2px" });
    err.textContent = "⚠ " + errorMsg;
    toast.appendChild(err);

  } else {
    // Texte original
    const orig = document.createElement("div");
    Object.assign(orig.style, {
      fontSize: "12px", color: "#aaa", marginBottom: "8px", fontStyle: "italic",
      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "268px",
    });
    orig.textContent = "\u201C" + original + "\u201D";
    orig.title = original;
    toast.appendChild(orig);

    // Hangul
    const hangul = document.createElement("div");
    Object.assign(hangul.style, {
      fontSize:   korean.length > 8 ? "20px" : "26px",
      fontWeight: "700",
      color:      "#1a1a2e",
      lineHeight: "1.3",
      wordBreak:  "keep-all",
    });
    hangul.textContent = korean;
    toast.appendChild(hangul);

    // Romanisation phonétique
    if (romanization) {
      const rom = document.createElement("div");
      Object.assign(rom.style, {
        fontSize: "13px", color: "#667eea", fontWeight: "500",
        marginTop: "4px", fontStyle: "italic",
      });
      rom.textContent = romanization;
      toast.appendChild(rom);
    }

    // ── Boutons ───────────────────────────────────────────────
    const actions = document.createElement("div");
    Object.assign(actions.style, { display: "flex", gap: "8px", marginTop: "12px" });

    // 🔊 Écouter — Web Speech API (natif, pas de fetch)
    const listenBtn = document.createElement("button");
    Object.assign(listenBtn.style, {
      background: "linear-gradient(135deg,#667eea,#764ba2)",
      border: "none", borderRadius: "8px", padding: "5px 12px",
      fontSize: "12px", color: "white", cursor: "pointer",
      fontFamily: "inherit", fontWeight: "600",
    });
    listenBtn.textContent = "🔊 Écouter";

    if ("speechSynthesis" in window) {
      listenBtn.onclick = () => {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(korean);
        utter.lang = "ko-KR";
        utter.rate = 0.85;
        utter.onstart = () => {
          listenBtn.textContent = "🔊 …";
          listenBtn.disabled = true;
        };
        utter.onend = utter.onerror = () => {
          listenBtn.textContent = "🔊 Écouter";
          listenBtn.disabled = false;
        };
        window.speechSynthesis.speak(utter);
      };
    } else {
      listenBtn.disabled = true;
      listenBtn.title = "Web Speech API non disponible sur cette page";
    }
    actions.appendChild(listenBtn);

    // Copier
    const copyBtn = document.createElement("button");
    Object.assign(copyBtn.style, {
      background: "none", border: "1px solid #e0e0e0", borderRadius: "8px",
      padding: "5px 12px", fontSize: "12px", color: "#667eea",
      cursor: "pointer", fontFamily: "inherit", fontWeight: "600",
    });
    copyBtn.textContent = "Copier";
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(korean).then(() => {
        copyBtn.textContent = "✓ Copié !";
        setTimeout(() => { copyBtn.textContent = "Copier"; }, 1500);
      });
    };
    actions.appendChild(copyBtn);

    toast.appendChild(actions);
  }

  document.body.appendChild(toast);
  toast._timer = setTimeout(dismiss, 8000);
}
