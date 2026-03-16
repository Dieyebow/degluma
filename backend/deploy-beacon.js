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
        // Create a unique beacon folder in the FTP root
        const beaconName = "TROUVE_MOI_FTP_BEACON_"
        console.log(`Creating beacon directory: ${beaconName}`)
        await client.ensureDir(beaconName)
        
        console.log("Beacon directory created in absolute root of FTP account.")
    } catch (err) {
        console.error("Beacon Error:", err)
    } finally {
        client.close()
    }
}

main()
