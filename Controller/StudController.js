const Student = (req, res) => {
    res.send('Hello, All Student!');
};

const PutStudent = (req, res) => {
    const { email, pasword } = req.body;
    res.json({ msg:email});
}

module.exports = { Student, PutStudent };
