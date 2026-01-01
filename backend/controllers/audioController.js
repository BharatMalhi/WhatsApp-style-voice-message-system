exports.uploadAudio = (req, res) => {
if (!req.file) {
return res.status(400).json({ message: 'No audio file uploaded' });
}


res.status(200).json({
message: 'Audio uploaded successfully',
fileUrl: `http://localhost:5000/uploads/${req.file.filename}`
});
};