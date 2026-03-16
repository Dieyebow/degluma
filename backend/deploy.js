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
        console.log("Logged in successfully!")

        // 1. Upload folders
        console.log("Uploading 'src' folder...")
        await client.uploadFromDir("src", "src")

        console.log("Uploading 'public' folder (Vue Build)...")
        await client.uploadFromDir("public", "public")

        console.log("Uploading 'prisma' folder...")
        await client.uploadFromDir("prisma", "prisma")

        console.log("Uploading pre-generated Prisma client node_modules binaries...")
        await client.uploadFromDir("node_modules/@prisma/client", "node_modules/@prisma/client")

        // 2. Upload individual files
        console.log("Uploading configuration files...")
        await client.uploadFrom("package.json", "package.json")
        await client.uploadFrom("package-lock.json", "package-lock.json")
        
        // Upload .env if exists
        const envPath = path.join(__dirname, ".env");
        const fs = require('fs');
        if (fs.existsSync(envPath)) {
             await client.uploadFrom(".env", ".env")
        }

        console.log("Deployment upload completed successfully!")
    } catch (err) {
        console.error("Deploy Error:", err)
    } finally {
        client.close()
    }
}

main()
