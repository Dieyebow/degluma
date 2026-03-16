const ftp = require("basic-ftp")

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

        console.log("Uploading 'package.json'...")
        await client.uploadFrom("package.json", "package.json")

        console.log("Uploading 'prisma' folder...")
        await client.uploadFromDir("prisma", "prisma")

        console.log("Uploading '.env'...")
        const fs = require('fs')
        if (fs.existsSync(".env")) {
            await client.uploadFrom(".env", ".env")
        }

        console.log("Configs uploaded successfully!")
    } catch (err) {
        console.error("Upload Error:", err)
    } finally {
        client.close()
    }
}

main()
