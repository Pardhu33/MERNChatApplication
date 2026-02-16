import User from "../models/user.model.js";

export const getUsersForSidebar = async (req, res) => {
	try {
		const loggedInUserId = req.user._id;
		const { search } = req.query; // Get search term from query params

		let query = { _id: { $ne: loggedInUserId } };

		if (search) {
			// This regex makes the search case-insensitive ('i') 
			// and looks for the search string anywhere in the username
			query.username = { $regex: search, $options: "i" };
		}

		const filteredUsers = await User.find(query).select("-password");

		res.status(200).json(filteredUsers);
	} catch (error) {
		console.error("Error in getUsersForSidebar: ", error.message);
		res.status(500).json({ error: "Internal server error" });
	}
};