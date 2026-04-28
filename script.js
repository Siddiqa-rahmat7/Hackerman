let message = [
    "Initializing Hackerman Script...",
    "Connecting to the mainframe...",
    "Bypassing security protocols...",
    "Accessing confidential data...",
    "Downloading files...",
    "Encrypting data for secure transfer...",
    "Uploading data to the cloud...",
    "Covering tracks and erasing logs...",
    "Hackerman Script execution complete!"
]

const sleep = async (seconds) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => { resolve(true) }, seconds * 1000)
    })
}

const runHackermanScript = async (message) => {
    await sleep(2)
    //console.log(message)
    text.innerHTML = text.innerHTML + message + "<br>"
}

(async () => {
    for (let i = 0; i < message.length; i++) {
        await runHackermanScript(message[i])
    }
})()



