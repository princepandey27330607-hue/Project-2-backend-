const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/api/users', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: [
      { id: 1, name: "Abhay", role: "Developer" },
      { id: 2, name: "DecodeLabs", role: "Mentor" }
    ]
  });
});

app.post('/api/users', (req, res) => {
  const { name, role } = req.body;
  if (!name || !role) {
    return res.status(400).json({
      success: false,
      message: "Name and role are required!"
    });
  }
  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: { id: 3, name: name, role: role }
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});