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

        // 1. Create the server patch with relative paths to bypass absolute paths glitches inside CageFS
        const fs = require('fs')
        const path = require('path')
        const serverFile = path.join(__dirname, "src/server.js")
        
        let content = fs.readFileSync(serverFile, 'utf8')
        
        // Replace static fallback to relative sendFile
        const target = `const publicPath = path.join(__dirname, '../public');
app.use(express.static(publicPath));

// Fallback to index.html for Vue router on non-API routes
app.get('*', (req, res) => {
  if (!req.url.startsWith('/api') && !req.url.startsWith('/uploads')) {
    res.sendFile(path.join(publicPath, 'index.html'));
  }
});`

        const replacement = `const publicPath = path.join(__dirname, '../public');
app.use(express.static(publicPath));

// Fallback to index.html for Vue router on non-API routes
app.get('*', (req, res) => {
  if (!req.url.startsWith('/api') && !req.url.startsWith('/uploads')) {
    // Relative fallback for CageFS/Chroot isolated server setups
    res.sendFile('index.html', { root: './public' });
  }
});`

        if (content.includes(target)) {
            content = content.replace(target, replacement)
            console.log("Patch applied correctly inside local buffer.")
        } else {
             // Let's print out what we found to debug
             console.log("Target block not found precisely, doing safe string replace on sendFile only...")
             content = content.replace(`res.sendFile(path.join(publicPath, 'index.html'));`, `res.sendFile('index.html', { root: './public' });`)
        }

        const patchedFile = path.join(__dirname, "src/server-patched.js")
        fs.writeFileSync(patchedFile, content)

        console.log("Uploading patched server.js...")
        await client.ensureDir("src")
        await client.uploadFrom(patchedFile, "server.js")

        console.log("Patched server.js uploaded successfully!")
    } catch (err) {
        console.error("Patch Error:", err)
    } finally {
        client.close()
    }
}

main()
