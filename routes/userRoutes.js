const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {
  followUser,
  unfollowUser,
  getFollowers
} = require("../controllers/userController");

router.post(
  "/:id/follow",
  authMiddleware,
  followUser
);

router.delete(
  "/:id/follow",
  authMiddleware,
  unfollowUser
);

router.get(
  "/:id/followers",
  getFollowers
);

module.exports = router;