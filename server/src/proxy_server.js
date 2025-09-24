import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config({ path: "./../.env" });

const app = express();
app.use(cors({
    origin:['http://localhost:5173']
}));
app.use(express.json());

const PORT = process.env.PORT || 4000;
const REMOTE_BASE_URL = process.env.REMOTE_BASE_URL;

app.get('/profiles', async(req, res) => {
    try {
        const response = await axios.get(`${REMOTE_BASE_URL}/api/profiles/get-profiles`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.post('/profiles', async(req,res) => {
    try {
        const response = await axios.post(`${REMOTE_BASE_URL}/api/profiles/create-profile`, req.body);
         res.json(response.data);
    } catch (error) {
      res.status(500).json({error: error.message});
    }
})

app.put('/profiles', async(req,res) => {
    try {
        const response = await axios.put(`${REMOTE_BASE_URL}/api/profiles/update-profile`, req.body)
        res.json(response.data);
    } catch (error) {
       res.status(500).json({ error: error.message });
    }
})

app.delete('/profiles', async(req,res) => {
    try {
        const response = await axios.delete(`${REMOTE_BASE_URL}/api/profiles/delete-profile`, {data: req.body})
        res.json(response.data);
    } catch (error) {
       res.status(500).json({ error: error.message });
    }
})

app.listen(PORT,() => {
    console.log(`Server is running at ${PORT}`);
})