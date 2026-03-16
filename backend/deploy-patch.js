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

        // 1. Upload Src folder containing 'src/generated/client'
        console.log("Uploading patched 'src' folder...")
        await client.uploadFromDir("src", "src")

        // 2. Sync Prisma schema & server config
        console.log("Uploading .prisma schema...")
        await client.uploadFromDir("prisma", "prisma")
        
        console.log("Uploading package datasets...")
        await client.uploadFrom("package.json", "package.json")

        console.log("Patch uploaded successfully!")
    } catch (err) {
        console.error("Patch Error:", err)
    } finally {
        client.close()
    }
}

main()
