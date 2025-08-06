import userModel from "../models/user.js";


export const createUser = async({ username, email, password,} ) => {
    if (!username || !email || !password) {
        throw new Error('Username, email, and password are required');
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{username}, {email}],
    })
    if (isUserAlreadyExists) {
        throw new Error('User with this username or email already exists');

    }


    const hashedPassword = await userModel.hashPassword (password);
    if (!hashedPassword) {
        throw new Error('Failed to hash password');
    }
    const user = new userModel({
        username,
        email,
        password: hashedPassword

    });

    await user.save();

    delete user._doc.password; // Remove password from the response
    return user;

}


export const loginUser = async({ email, password}) => {
    const user = await userModel.findOne({ email }).select('+password');
    if (!user) {
      throw new Error("Invalid email");
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid password");

    }
    delete user._doc.password;
    return user;
}

