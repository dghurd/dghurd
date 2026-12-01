import fs from "node:fs"
import path from "node:path"

/**
 * Ping IndexNow after a production deploy of dillonghurd.com.
 * Do not run this for a preview URL. IndexNow asks Bing and the other
 * participating engines to recrawl the production pages.
 *
 * Usage: node scripts/indexnow.mjs --production
 */

const key = "b03071b0d7a20f323d1393107cf2557b"
const host = "dillonghurd.com"
const keyLocation = `https://${host}/${key}.txt`
const urls = [
  `https://${host}/`,
  `https://${host}/about`,
  `https://${host}/book`,
  `https://${host}/privacy`,
  `https://${host}/terms`,
  `https://${host}/llms.txt`,
  `https://${host}/llms-full.txt`,
]

const keyFile = path.join(process.cwd(), "public", `${key}.txt`)
const hosted = fs.readFileSync(keyFile, "utf8").trim()
if (hosted !== key) {
  console.error("The IndexNow key file does not match the key in this script.")
  process.exit(1)
}

if (!process.argv.includes("--production")) {
  console.log("IndexNow was not called. Re-run with --production after the production deploy.")
  console.log(`Key file: ${keyLocation}`)
  console.log(urls.map((url) => `- ${url}`).join("\n"))
  process.exit(0)
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList: urls }),
})
const body = await response.text()
console.log(`IndexNow ${response.status}`)
if (body) console.log(body)
if (response.status !== 200 && response.status !== 202) process.exit(1)
