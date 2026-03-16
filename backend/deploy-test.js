const ftp = require("basic-ftp")

async function main() {
    const client = new ftp.Client()
    client.ftp.verbose = true
    try {
        await client.access({
            host: "ftp.degluma.com",
            user: "deglumauser@degluma.com",
            password: "3o%c69\"U4-Q0Nq=ASHj*/{3\\,",
            secure: false // try insecure first, or true if required
        })
        console.log("Logged in successfully!")
        console.log("Current working directory:", await client.pwd())
        console.log("Directory listing:")
        const list = await client.list()
        for (const item of list) {
            console.log(`${item.type === 1 ? 'd' : '-'} ${item.name}`)
        }
    } catch (err) {
        console.error("FTP Error:", err)
    } finally {
        client.close()
    }
}

main()
