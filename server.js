const express = require('express');
const path = require("path")
const fs = require("fs")
const app = express();
const port = 3000;

app.use(express.json())

app.listen(port, () => {
  console.log(`Escoltant en el port ${port}`);
});


app.get('/mostranomselalami', (req, res) => {
  fs.readdir(path.join("ExamenAaDYussefElAlami"), { recursive: true }, (err, files) => {
    if (err) {
      return res.status(500).json({ message: "Error llegint el directori" });
    }
    
    console.log(files)
    return res.status(200).send({message: "Bien"})
  });

});

app.put("/copiafitxerelalami", async (req, res) => {
    try {

    const nou = await fs.readFileSync(path.join("ExamenAaDYussefElAlami", "Documents", "Docs1", "FitxerYussef.txt"), { encoding: 'utf8', flag: 'r' });
    const data = await fs.readFileSync(path.join("ExamenAaDYussefElAlami", "Documents", "FitxerOrigen.txt"), { encoding: 'utf8', flag: 'r' });

    await fs.writeFileSync(path.join("ExamenAaDYussefElAlami", "Documents", "Docs1", "FitxerDesti.txt"), data + nou, {flag: "a+"},(err) => {
    if (err) {
      return res.status(500).json({message: 'Error escrivint el fitxer'});
    }
    })

    res.json({mensaje: 'Fitxer actualitzat correctament'});

    } catch (error) {
        console.log(error)
    }

})

app.post("/writebufferselalami", async (req, res) => {
    const nom = Buffer.from("Yussef")
    const cognom1 = Buffer.from("El Alami")
    const cognom2 = Buffer.from("El Alami")

    const p = path.join("ExamenAaDYussefElAlami", "Documents", "Buffers")

    fs.mkdir(p, { recursive: true }, (err) => {
    if (err) throw err
    })

    fs.writeFile(path.join(p, "ex4yussefelalami.txt"), "", err => {
    if (err) {
        console.error(err);
    }
    });

    const ws = fs.createWriteStream(path.join(p, "ex4yussefelalami.txt"), "utf-8")

    ws.write(nom.toString() + cognom1.toString() + cognom2.toString() + "22/05/2026")

    res.send({message: "Ok"})
})

app.post("/llegirimatgeelalami", async (req, res) => {
  const carpeta = path.join("ExamenAaDYussefElAlami", "Imatges")
  let bien = false;

  fs.readdir(carpeta, { recursive: true }, (err, files) => {
    if (err) {
      return res.status(500).json({ message: "Error llegint el directori" });
    }
    
    for (let i = 0; i < files.length; i++) {
      
      if (files[i].endsWith(".png") && files[i].toLowerCase().startsWith("i")) {
          bien = true
        
          const readableStream = fs.createReadStream(path.join(carpeta, files[i]), {highWaterMark: 4096})
          console.log(files[i])
          readableStream.on("data", (chunk) => {
            console.log(chunk)
          })
          return res.status(200).send({message: "Bien"})
      }
    }
  });

  
  if (!bien) {
    console.log("Nah!")
    return res.status(500).send({message: "Nah!"})
  }
})