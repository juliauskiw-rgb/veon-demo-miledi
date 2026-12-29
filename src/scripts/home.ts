type Item = [string, number, string, number];
const data = JSON.parse(document.getElementById("data")!.textContent!) as { pick: Record<string, Item[]>; gift: [string, number][] };
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const money = (n: number | string) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") + "\u00A0грн";
const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const CLOSE = 20 * 60;
const list = $("#list"), start = $<HTMLSelectElement>("#start"), title = $("#fit-title");
const studs = [...document.querySelectorAll<HTMLButtonElement>(".stud")];
let len = "60";
const span = (cls: string, text: string) => Object.assign(document.createElement("span"), { className: cls, textContent: text });
function draw(animate: boolean) {
  const from = Number(start.value);
  title.textContent = `Вміщується у ${len} хвилин`;
  list.replaceChildren(...data.pick[len].map(([name, min, price, more], k) => {
    const li = document.createElement("li"), end = from + min;
    li.style.setProperty("--k", String(k));
    li.append(span("n", name), span("t num", end <= CLOSE ? `${min} хв, до ${hm(end)}` : `${min} хв, салон до 20:00`), span("p num", (more ? "від " : "") + money(price)));
    return li;
  }));
  list.classList.remove("swap");
  if (animate) { void list.offsetWidth; list.classList.add("swap"); }
}
studs.forEach((s) => s.addEventListener("click", () => {
  len = s.dataset.min!;
  studs.forEach((x) => x.setAttribute("aria-pressed", String(x === s)));
  draw(true);
}));
start.addEventListener("change", () => draw(false));
const range = $<HTMLInputElement>("#sum"), out = $("#sum-out"), fits = $("#fits");
function gift() {
  const sum = Number(range.value);
  out.textContent = money(sum);
  range.setAttribute("aria-valuetext", `${sum} гривень`);
  fits.replaceChildren(...data.gift.filter(([, p]) => p <= sum).slice(-4).reverse().map(([n, p], k) => {
    const li = document.createElement("li");
    li.style.setProperty("--k", String(k));
    li.append(span("n", n), Object.assign(document.createElement("b"), { className: "num", textContent: money(p) }));
    return li;
  }));
}
range.addEventListener("input", gift);
draw(false);
gift();
