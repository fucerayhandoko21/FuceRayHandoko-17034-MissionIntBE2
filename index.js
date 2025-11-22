import express from 'express';
import mysql from 'mysql';

const app = express();
const port = 3000;
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'missionIntBE2A'
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connection.connect((err) => {
  if(err){
    console.log(`mysql error`)
    return;
  }
  console.log(`mysql tersambung`);
});

app.get('/mission2A', (req, res) => {
  const query = 'SELECT * FROM mission2a';

  connection.query(query, (err,result) =>{
    if(err){
      res.status(500).json({ error: err.message });
    return;
    }
    res.json(result)
  })
})

app.get('/mission2A/:idCourse', (req, res) => {
  const idCourse = req.params.idCourse
  const query = 'SELECT * FROM mission2a WHERE idCourse = ?';

  connection.query(query,idCourse, (err,result) =>{
    if(err){
      res.status(500).json({ error: err.message });
    return;
    }
    res.json(result)
  });
});


app.post('/mission2a', (req, res) => {
  const { idCourse, courseName, category, tutorName, price } = req.body;
  const query = 'INSERT INTO mission2a(`idCourse`, `courseName`, `category`, `tutorName`, `price`) VALUES (?,?,?,?,?)'

  connection.query(query, [idCourse, courseName, category, tutorName, price], (err,result) =>{
    if(err){
      res.status(500).json({ error: err.message });
    return;
    }
    res.json(result)
});
});

app.patch('/mission2a/:idCourse', (req, res) => {
  const idCourse = req.params.idCourse;
  const data = req.body;
  
  const query = "UPDATE mission2a SET ? WHERE idCourse = ?"
  connection.query (query,[data, idCourse], (err, result) => {
    if(err) {
      res.status(500).json({error: err.message});
      return;
    }
    res.json({
      message:"Data berhasil diubah",
      updated : data
    });
  });
});

app.delete('/mission2a/:idCourse', (req,res) => {
  const idCourse = req.params.idCourse

  const query = "DELETE FROM mission2a WHERE idCourse = ?"
  connection.query (query, idCourse, (err, result) => {
    if(err) {
      res.status(500).json({error: err.message});
      return;
    }
    res.json(result);
  });
});

app.listen (port, () => {
  console.log(`Aplikasi ini berjalan di http://localhost:${port}`)
}); 
