// Developers:
//1. Inon Davidov
//2. Orel Shabat

import User from '../models/user_model.js';

async function addNewUser(req, res) {
	try {
		const newUser = new User(req.body);
		await newUser.save().then((user) => {
			return res.status(201).json(user);
		});
	} catch (error) {
		return res.status(400).json({ error: error });
	}
}

export { addNewUser };
