import fetch from "node-fetch";
import * as cheerio from "cheerio";

const BOE_URL = "https://www.boe.es/eli/es/res/2025/10/17/%282%29";

export async function fetchBoeHolidays() {
  const res = await fetch(BOE_URL, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; scraper/1.0)",
    },
  });
  if (!res.ok) throw new Error("Failed to fetch BOE page");

  const html = await res.text();
  const $ = cheerio.load(html);

  // Get all text nodes
  const text = $("body").text();

  // Simple regex for Spanish calendar dates
  const regex = /(\d{1,2}) de ([A-Za-z]+)\s*(\d{4})?/g;
  const matches = [];
  let m;
  while ((m = regex.exec(text)) !== null) {
    matches.push(m[0].trim());
  }

  const uniqueMatches = Array.from(new Set(matches));

  return uniqueMatches;
}
