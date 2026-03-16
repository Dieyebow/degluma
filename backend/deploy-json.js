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

        console.log("Uploading lightweight package.json...")
        await client.uploadFrom("package.json", "package.json")

        console.log("File uploaded successfully!")
    } catch (err) {
        console.error("Upload Error:", err)
    } finally {
        client.close()
    }
}

main()
