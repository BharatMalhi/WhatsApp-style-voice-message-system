const express = require('express');
const cors = require('cors');
const audioRoutes = require('./routes/audioRoutes');


const app = express();
app.use(cors());
app.use('/uploads', express.static('uploads'));


app.use('/api/audio', audioRoutes);


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// ================================
// BACKEND: routes/audioRoutes.js
// ================================
const express = require('express');
const multer = require('multer');
const { uploadAudio } = require('../controllers/audioController');


const router = express.Router();


const storage = multer.diskStorage({
destination: 'uploads/',
filename: (req, file, cb) => {
cb(null, Date.now() + '.webm');
}
});


const upload = multer({ storage });


router.post('/upload', upload.single('audio'), uploadAudio);


module.exports = router;