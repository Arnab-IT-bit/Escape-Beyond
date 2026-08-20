const multer = require('multer')

// store the file 

const storageDest = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null , './uploads/destCards')
    },
    filename : (req, file,cb) => {
        cb(null, Date.now()+"-"+file.originalname)
    }
})
// which type of file are allowed to upload
const fileFilter = (req, file, cb) => {
    
}
 const upload = multer({storage: storageDest, limits : {fileSize: 5*1024*1024  }}) // maximum 5MB filecan be uploaded

// for hotels 
const storageHotels = multer.memoryStorage();

const uploadHotels = multer({
    storage: storageHotels,
    limits: {
        fileSize: 50 * 1024 * 1024
    }
});


 module.exports = {upload, uploadHotels}
