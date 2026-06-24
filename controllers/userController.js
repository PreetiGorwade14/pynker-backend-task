const db = require("../database/db");

exports.followUser = (req, res) => {

  const followerId = req.user.id;
  const followingId = Number(req.params.id);

  if (followerId === followingId) {
    return res.status(400).json({
      message: "Cannot follow yourself"
    });
  }

  db.get(
    "SELECT * FROM follows WHERE follower_id=? AND following_id=?",
    [followerId, followingId],
    (err, row) => {

      if (row) {
        return res.status(400).json({
          message: "Already following"
        });
      }

      db.run(
        "INSERT INTO follows(follower_id,following_id) VALUES(?,?)",
        [followerId, followingId],
        (err) => {

          if (err) {
            return res.status(500).json(err);
          }

          res.json({
            message: "Followed successfully"
          });

        }
      );
    }
  );
};

exports.unfollowUser = (req, res) => {

  const followerId = req.user.id;
  const followingId = Number(req.params.id);

  db.run(
    "DELETE FROM follows WHERE follower_id=? AND following_id=?",
    [followerId, followingId],
    function (err) {

      if (this.changes === 0) {
        return res.status(404).json({
          message: "Not following user"
        });
      }

      res.json({
        message: "Unfollowed successfully"
      });

    }
  );
};

exports.getFollowers = (req, res) => {

  const userId = Number(req.params.id);

  db.all(
    `
    SELECT users.id, users.name, users.email
    FROM follows
    JOIN users
    ON follows.follower_id = users.id
    WHERE follows.following_id = ?
    `,
    [userId],
    (err, rows) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(rows);

    }
  );
};