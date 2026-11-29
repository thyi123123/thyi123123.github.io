"""Refresh source-dated observations; preserve good data on partial failures."""
import csv
import io
import json
import math
import re
from datetime import date, datetime
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree

from bs4 import BeautifulSoup

target = Path("weekly.js")
prefix = "window.irWeekly = "
state = json.loads(target.read_text("utf-8").removeprefix(prefix).strip().removesuffix(";"))


def fetch(url):
    with urlopen(Request(url, headers={"User-Agent": "IRMetalsWeekly/1.0"}), timeout=30) as response:
        return response.read()


def save(symbol, price, day, unit, source, url, baseline):
    value = float(price)
    previous = state["prices"].get(symbol, {}).get("date", baseline)
    if not math.isfinite(value) or value <= 0:
        raise ValueError("invalid price")
    if previous <= day <= date.today().isoformat():
        state["prices"][symbol] = dict(date=day, row=[value, unit, source + ", " + day, url])


def precious(symbol):
    url = "https://api.gold-api.com/price/" + symbol
    data = json.loads(fetch(url))
    if data["symbol"] != symbol:
        raise ValueError("unexpected symbol")
    save(symbol, data["price"], data["updatedAt"][:10], "USD / troy ounce", "Gold API", url, "2026-11-28")


def monthly(symbol, series):
    url = "https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + series
    rows = csv.reader(io.StringIO(fetch(url).decode("utf-8-sig")))
    next(rows)
    day, value = next((d, v) for d, v in reversed(list(rows)) if v not in ("", "."))
    unit = "USD / dry metric ton" if symbol == "IRON" else "USD / metric ton"
    save(symbol, value, day, unit, "IMF via FRED, monthly average", "https://fred.stlouisfed.org/series/" + series, "2026-11-01")


def yard():
    url = "https://dndscrapmetal.com/current-market-prices/"
    soup = BeautifulSoup(fetch(url), "html.parser")
    label = soup.find(string=re.compile(r"Houston.*prices as of", re.I))
    stamp = re.search(r"[A-Za-z]{3,9} \d{1,2}, \d{4}", label or "")
    if not stamp:
        raise ValueError("Houston price date not found")
    day = datetime.strptime(stamp[0][:3] + stamp[0][stamp[0].index(" "):], "%b %d, %Y").date().isoformat()
    table = label.find_next("table")
    for symbol, grade in [("BR", "Yellow Brass"), ("SS", "304 Stainless Steel")]:
        cell = table.find(lambda el: el.name in ("td", "th") and el.get_text(strip=True).lower() == grade.lower())
        match = re.search(r"\$\s*([\d.]+)\s*/\s*lb", cell.parent.get_text(" ", strip=True), re.I)
        save(symbol, match[1], day, "USD / lb (" + grade + " scrap)", "D&D Houston", url, "2026-11-24")


def news():
    feed = ElementTree.fromstring(fetch("https://worldsteel.org/feed/"))
    items = {n["url"]: n for n in state["news"]}
    for item in feed.findall(".//item"):
        url = item.findtext("link") or ""
        title = item.findtext("title") or ""
        if url.startswith("https://worldsteel.org/") and title and "electron" not in title.lower():
            items[url] = dict(title=title, url=url, source="World Steel Association",
                              date=parsedate_to_datetime(item.findtext("pubDate")).date().isoformat())
    if not items:
        raise ValueError("empty news feed")
    state["news"] = sorted(items.values(), key=lambda n: n["date"], reverse=True)[:12]


jobs = [(precious, (s,)) for s in ("XAU", "XAG", "XPT", "XPD")]
jobs += [(monthly, (s, code)) for s, code in dict(XCU="PCOPPUSDM", ALU="PALUMUSDM", NI="PNICKUSDM", PB="PLEADUSDM", ZNC="PZINCUSDM", IRON="PIORECRUSDM").items()]
jobs += [(yard, ()), (news, ())]
errors = 0
for func, args in jobs:
    try:
        func(*args)
    except Exception as exc:
        errors += 1
        print(f"::warning::{func.__name__} {args}: {exc}")
if errors == len(jobs):
    raise SystemExit("All sources failed; retaining previous deployment")
target.write_text(prefix + json.dumps(state, indent=2, sort_keys=True) + ";\n", encoding="utf-8")
