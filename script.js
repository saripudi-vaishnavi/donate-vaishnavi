const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

document.getElementById("copyNumber").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("8919160161");
    showToast("Phone number copied");
  } catch {
    showToast("Phone number: 8919160161");
  }
});

document.getElementById("shareButton").addEventListener("click", async () => {
  const data = {
    title: "Support Saripudi Vaishnavi",
    text: "Please support Saripudi Vaishnavi. Every contribution and share matters.",
    url: location.href
  };
  if (navigator.share) {
    try { await navigator.share(data); }
    catch (error) { if (error.name !== "AbortError") showToast("Could not share right now"); }
  } else {
    try {
      await navigator.clipboard.writeText(location.href);
      showToast("Page link copied");
    } catch {
      showToast("Copy the page link from your browser");
    }
  }
});
