export function buildQuote(form) {
  const clean = (key) => String(form[key] ?? "").trim();
  if (!clean("name") || !clean("product")) return "";
  const fields = [
    ["Name / company", "name"],
    ["Product / service", "product"],
    ["Material / grade", "material"],
    ["Thickness / dimensions", "size"],
    ["Quantity", "qty"],
    ["Need-by date", "due"],
    ["Drawing / revision", "drawing"],
    ["Tolerances, finish or notes", "details"],
  ];
  return [
    "Hi NIS, could you quote this job?",
    ...fields.filter(([, key]) => clean(key)).map(([label, key]) => label + ": " + clean(key)),
  ].join("\n");
}

export function quoteLinks(message, whatsappNumber) {
  if (!message || !/^\d{9,15}$/.test(whatsappNumber)) return null;
  const recipients = ["bhat.national@gmail.com"];
  return {
    whatsapp: "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent("[NIS WEBSITE QUOTE]\n" + message),
    email: "mailto:" + recipients.join(",") + "?subject=" + encodeURIComponent("NIS website quote request") + "&body=" + encodeURIComponent(message),
  };
}
