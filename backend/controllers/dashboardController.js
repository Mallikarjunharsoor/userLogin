const { getUserById } = require("../models/userModel");

const getDashboard = async (req, res, next) => {
  try {
    const user = await getUserById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Dashboard data fetched successfully",
      user
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDashboard
};
