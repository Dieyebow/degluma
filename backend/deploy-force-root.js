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

        console.log("Forcing upload of 'public' CONTENTS straight to absolute root mapping...")
        // Upload contents directly to FTP account root /
        // This will place index.html directly into the locked landing zone.
        await client.uploadFromDir("public", "") 

        console.log("Upload forced successfully to root!")
    } catch (err) {
        console.error("Upload Error:", err)
    } finally {
        client.close()
    }
}

main()
