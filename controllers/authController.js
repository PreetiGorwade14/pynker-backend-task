const db = require("../database/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "All fields required"
    });
  }

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, user) => {

      if (user) {
        return res.status(400).json({
          message: "Email already exists"
        });
      }

      const hashedPassword =
        await bcrypt.hash(password, 10);

      db.run(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name, email, hashedPassword],
        function (err) {

          if (err) {
            return res.status(500).json(err);
          }

          const token = jwt.sign(
            { id: this.lastID },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
          );

          res.status(201).json({
            token
          });
        }
      );
    }
  );
};

exports.login = (req, res) => {

  const { email, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, user) => {

      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      const match =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!match) {
        return res.status(401).json({
          message: "Invalid credentials"
        });
      }

      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        token
      });

    }
  );
};