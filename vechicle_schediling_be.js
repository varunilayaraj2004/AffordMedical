const express = require('express');
const router = express.Router();
const app = express();

app.use(express.json());
app.get('https://4.224.186.213/evaluation-service/depots', (req, res) => {
    res.json(
        "depots"[
            
        ]
    )
});

app.get('https://4.224.186.213/evaluation-service/vechicles',(req,res) =>{
    res.json()
});

app.get('https://4.224.186.213/evaluation-service/vechicle-schedule',)
app.listen(3000, () => {
    console.log('Server is running on port 3000');
})           
