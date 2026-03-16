const ftp = require("basic-ftp")
const path = require("path")

async function main() {
    const client = new ftp.Client()
    client.ftp.verbose = true
    try {
        await client.access({
            host: "ftp.degluma.com",
            user: "deglumauser@degluma.com",
            password: "3o%c69\"U4-Q0Nq=ASHj*/{3\\,",
            secure: false
        })
        console.log("Logged in.")

        console.log("Uploading patched seed.js...")
        await client.ensureDir("src")
        await client.uploadFrom(path.join(__dirname, "src/seed.js"), "seed.js")

        console.log("Patched seed.js uploaded successfully!")
    } catch (err) {
        console.error("Upload Error:", err)
    } finally {
        client.close()
    }
}

main()
