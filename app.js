(() => {
  const byId = (id) => document.getElementById(id);

  byId("name").textContent = CARD.name;
  byId("company").textContent = CARD.company;
  byId("title").textContent = CARD.title;
  document.querySelector(".avatar").textContent = CARD.initials;
  byId("tagline").textContent = CARD.tagline;
  byId("footerLine").textContent = CARD.footer;

  const setOptionalLink = (id, value, prefix = "") => {
    const el = byId(id);
    if (!value) {
      el.classList.add("hidden");
      return;
    }
    el.href = prefix + value;
  };

  setOptionalLink("resumeBtn", CARD.resumeUrl);
  setOptionalLink("linkedinBtn", CARD.linkedin);
  setOptionalLink("githubBtn", CARD.github);
  setOptionalLink("emailBtn", CARD.email, "mailto:");

  const chips = byId("chips");
  CARD.focus.forEach((item) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = item;
    chips.appendChild(chip);
  });

  function cardUrl() {
    return CARD.siteUrl || window.location.href.split("#")[0];
  }

  function toast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1800);
  }

  byId("shareBtn").addEventListener("click", async () => {
    const shareData = {
      title: `${CARD.name} — ${CARD.title}`,
      text: `${CARD.name} — ${CARD.title}`,
      url: cardUrl()
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(cardUrl());
        toast("Card link copied");
      }
    } catch (err) {
      if (err?.name !== "AbortError") toast("Share canceled or unavailable");
    }
  });

  byId("copyBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cardUrl());
      toast("Card link copied");
    } catch {
      toast("Copy unavailable");
    }
  });
})();
