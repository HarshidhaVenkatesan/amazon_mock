const demoDocs = [
  {
    name: "washing-machine-user-manual.pdf",
    content: "DEMO USER MANUAL\nProduct: IFB Executive Plus VX\nError E4: Check water inlet and drain path.\nInstallation: Remove transit bolts before first use."
  },
  {
    name: "washing-machine-warranty.pdf",
    content: "DEMO WARRANTY CERTIFICATE\nProduct: IFB Executive Plus VX\nWarranty: 2 years from delivery date.\nService: Contact authorized service center."
  },
  {
    name: "washing-machine-installation-sop.pdf",
    content: "DEMO INSTALLATION SOP\nStep 1: Unpack and inspect.\nStep 2: Remove transit bolts.\nStep 3: Connect inlet and drain hoses.\nStep 4: Level the machine and run a test cycle."
  }
];

function showPage(id) {
  document.querySelectorAll(".page").forEach(el => el.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2600);
}
function placeOrder() {
  document.getElementById("order-id").textContent = "408-" + Math.floor(1000000 + Math.random() * 8999999) + "-" + Math.floor(100000 + Math.random() * 899999);
  showPage("confirmation");
}
async function sendDocuments() {
  const button = document.getElementById("ingest-btn");
  const results = document.getElementById("cam-results");
  button.disabled = true;
  button.textContent = "Sending documents to CAM…";
  results.innerHTML = "";
  const allResults = [];
  try {
    for (const doc of demoDocs) {
      // These are lightweight text fixtures named .pdf for demo wiring only.
      // Replace with valid PDF assets before testing actual document processing.
      const blob = new Blob([doc.content], { type: "application/pdf" });
      const form = new FormData();
      form.append("file", blob, doc.name);
      const response = await fetch("/api/cam/ingest", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || `CAM returned HTTP ${response.status}`);
      allResults.push(data);
    }
    results.innerHTML = "<h3>CAM responses</h3>" + allResults.map((item, i) => `
      <div class="result"><b>${escapeHtml(item.fileName || demoDocs[i].name)}</b>
      <span class="${item.ok ? "green" : "red"}">${escapeHtml(item.status || `HTTP ${item.upstreamStatus || "OK"}`)}</span>
      <pre>${escapeHtml(JSON.stringify(item, null, 2))}</pre></div>`).join("");
    toast("Product documents sent to CAM.");
  } catch (error) {
    results.innerHTML = `<div class="result red">Upload failed: ${escapeHtml(error.message)}</div>`;
  } finally {
    button.disabled = false;
    button.textContent = "Send product details & specs to CAM";
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
}
