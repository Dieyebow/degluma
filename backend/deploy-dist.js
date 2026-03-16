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

        // Clean up previous accidential upload folder
        console.log("Cleaning up temporary artifacts...");
        try {
            await client.removeDir("public/public")
            console.log("Cleaned.")
        } catch(e) {
            console.log("No cleanup needed or already cleaned.")
        }

        console.log("Uploading direct 'website/dist' contents to server '/public' folder...");
        await client.uploadFromDir(path.join(__dirname, "../website/dist"), "public")

        console.log("Frontend Build deployed successfully!")
    } catch (err) {
        console.error("Upload Error:", err)
    } finally {
        client.close()
    }
}

main()
