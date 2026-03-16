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

        // List files in FTP Root (which is deglumauser folder!)
        const list = await client.list()
        console.log("Root listing:\n", list.map(i => `${i.type === 1 ? 'd' : '-'} ${i.name}`).join("\n"))

    } catch (err) {
        console.error("Inspect Error:", err)
    } finally {
        client.close()
    }
}

main()
