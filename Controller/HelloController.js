const simpleGet = (req, res) => {
    res.send('Hello World!');
};
const getJson = (req, res) => {
    res.json({ message: 'Hello World!' });
}

module.exports = { simpleGet, getJson };
