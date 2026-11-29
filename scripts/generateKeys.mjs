// Generates Convex Auth signing keys into the given folder (never commit them).
// Usage: node scripts/generateKeys.mjs <outDir>
import { exportJWK, exportPKCS8, generateKeyPair } from "jose"
import { writeFileSync } from "node:fs"
import { join } from "node:path"

const outDir = process.argv[2]
if (!outDir) throw new Error("Pass an output folder")
const keys = await generateKeyPair("RS256", { extractable: true })
const privateKey = await exportPKCS8(keys.privateKey)
const publicKey = await exportJWK(keys.publicKey)
writeFileSync(join(outDir, "JWT_PRIVATE_KEY"), privateKey.trimEnd().replace(/\n/g, " "))
writeFileSync(join(outDir, "JWKS"), JSON.stringify({ keys: [{ use: "sig", ...publicKey }] }))
console.log("Keys written")
