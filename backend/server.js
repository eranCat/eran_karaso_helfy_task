const express = require('express');
const app = express();
const PORT = 4000;
const cors = require("cors");

app.use(express.json());
app.use(cors());

// app.get('/', (req, res) => {
//     res.send('Server is running!');
// });

const tasksRouter = require('./routes/TasksRoute');
app.use('/api/tasks', tasksRouter);

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
