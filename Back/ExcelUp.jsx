const upload = multer({ dest: "uploads/" })

import multer from "multer"
import XLSX from "xlsx"

/* =========================
   UPLOAD EXCEL
========================= */
router.post(
  "/upload",
  AuthMiddleware,
  upload.single("file"),
  async (req, res) => {
    try {
      const filePath = req.file.path
      const workbook = XLSX.readFile(filePath)
      const sheet = workbook.SheetNames[0]
      const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheet])

      const user_id = req.userData.id
const t2=Object.keys(data[0])
if (sameItems(acpt,t2)) {
   for (const row of data) {
      
   await db.query(
          `INSERT INTO profiles 
          (user_id, Name, Email, DOB, Phone, Info, Personality, Department)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            user_id,
            row.Name,
            row.Email,
            row.Birthday,
            row.Phone,
            row.Info,
            row.Personality,
            row.Department,
          ]
        ) 
      } 
// cleanup uploaded file
   fs.unlinkSync(filePath)

      return res.status(200).json({
        message: "File Uploaded Successfully",
        color: "green",
      })  
}else{
  return res.status(309).json({
        message: "Wrong Column Format",
        color: "red",
      })
}
    
      

    } catch (err) {
      console.error(err)
      return res.status(500).json({
        message: "File upload failed",
        color: "red",
      })
    }
  }
)
