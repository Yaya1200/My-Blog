import express from "express";
const app = express();
const port = 5000;
const postblogs = []
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))


app.get('/', (req,res)=>{
res.render("home.ejs",{postblogs});
})
app.get('/my-blogs', (req, res)=>{
  res.render("index.ejs")
})
app.post('/submit', (req, res) => {
  const inputtitle = req.body['title'];
  const inputcontent = req.body['content'];

  if (inputtitle && inputcontent) {
    postblogs.push({ title1: inputtitle, content1: inputcontent });
    console.log(postblogs);
  }
  res.render("home.ejs",{
    postblogs
  })
})
  
app.listen(port , ()=>{
  console.log(`Listening to: ${port}`)
})
