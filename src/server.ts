import express, {Application,Request,Response} from 'express';
import cors from 'cors';
import path from 'path';
const app:Application = express();

app.use(cors());
app.use(express.json());
app.use(express.static('./client'));
app.use('/', express.static(path.join(import.meta.dirname, 'client')));

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
}); 