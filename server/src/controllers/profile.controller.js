import db from "../db/db.js";

export const createProfile = async(req, res) => {
   try {
        const {name, headline, location, connections, profileUrl} = req.body;
        const sql = `INSERT INTO users (name, headline, location, connections, profileUrl) 
        VALUES (?, ?, ?, ?, ?)
        `;
        
        const values = [name, headline, location, connections, profileUrl];
        const [result] = await db.promise().query(sql,values);
        
        console.log("Profile is created");
        res.status(201).json({message: "Profile created successfully", id: result.insertId});
   } catch (error) {
         console.error(error);
         res.status(500).json({ message: "Unexpected error" });
   }
};

export const getProfiles = async(req, res) => {
    try {
        const sql = `SELECT * FROM users`;
        const [result] = await db.promise().query(sql);
        
        res.status(200).json(result);
    } catch (error) {
        console.error(error);
         res.status(500).json({ message: "Error fetching profiles" });
    }
}

export const updateProfile = async(req, res) => {
    try{
        
        const {id, name, headline, location, connections, profileUrl} = req.body;
        
        const sql = `UPDATE users
                    SET name = ?, headline = ?, location = ?, connections =  ?, profileUrl = ? WHERE id = ?`

        const values = [name, headline, location, connections, profileUrl, id];
      
        const [result] = await db.promise().query(sql,values);
        
        if(result.affectedRows === 0) return res.status(404).json({message:"Profile not found"});

        res.status(200).json({message: "Profile updated successfully"});
    }catch(error) {
        console.error(error);
        res.status(500).json({ message: "Error updating profile" });
    }
}

export const deleteProfile = async(req, res) => {
    try {
        const {id} = req.body;
        
        const sql = `DELETE FROM users WHERE id = ?`;
        const[result] = await db.promise().query(sql,[id]);
        
        if(result.affectedRows === 0)  return res.status(404).json({message:"Profile not found"});
        res.status(200).json({message: "Profile deleted successfully"});
    } catch (error) {
         console.error(error);
        res.status(500).json({ message: "Error deleting profile" });
    }
};