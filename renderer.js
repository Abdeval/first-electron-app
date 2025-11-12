const information = document.getElementById('info');
information.innerText = `This app is using chrome (v${window.versions.chrome}), Node.js (v${window.versions.node()}), and Electron (v${window.versions.electron()})`

async function func() {
    const response = await window.versions.ping();
    console.log(response);
    const span = document.getElementById('ping');
    span.innerText = `Ping ${response}`;
}

func();