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

        // List files in public folder relative to FTP root
        // Wait! In FTP root, public_html/degluma.com/deglumauser/ is the root!
        // Is 'public' still there? Or was it moved?
        // If it was MOVED in SSH, then it is ABSENT in FTP now!
        try {
            const list = await client.list("public")
            console.log("Public folder listing:\n", list.map(i => `${i.type === 1 ? 'd' : '-'} ${i.name}`).join("\n"))
        } catch (e) {
            console.log("Could not list public/ from FTP. (Maybe moved successfully).")
        }

    } catch (err) {
        console.error("Inspect Error:", err)
    } finally {
        client.close()
    }
}

main()
