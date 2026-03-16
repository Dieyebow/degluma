const ftp = require("basic-ftp")
const fs = require("fs")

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
        
        // Write a probe file
        fs.writeFileSync("WHERE_AM_I.txt", "degluma-deploy-probe")
        await client.uploadFrom("WHERE_AM_I.txt", "WHERE_AM_I.txt")
        console.log("Uploaded WHERE_AM_I.txt")
    } catch (err) {
        console.error("FTP Error:", err)
    } finally {
        client.close()
    }
}

main()
