import mongoose from "mongoose";
import argon2 from "argon2";

// will be simple fr

// Define the interface for the User document methods
interface IUserMethods {
	comparePassword(candidatePassword: string): Promise<boolean>;
}

// Define the interface for the User document
interface IUser {
	username: string;
	password: string;
}

// Combine to create the Model type
type UserModel = mongoose.Model<IUser, {}, IUserMethods>;

const userSchema = new mongoose.Schema<IUser, UserModel, IUserMethods>({
	// user name
	username: {
		type: String,
		required: true,
		unique: true,
		trim: true
	},
	password: {
		type: String,
		required: true
	}

}, { timestamps: true })


userSchema.pre("save", async function () {
	// hash the password
	if (this.isModified("password")) {
		this.password = await argon2.hash(this.password);
	}

});
userSchema.methods.comparePassword = async function (candidatePassword: string) {
	try {
		const isVerified = await argon2.verify(this.password, candidatePassword)
		return isVerified // true false

	} catch (e) {
		throw e
	}
}

export const User = mongoose.model<IUser, UserModel>("User", userSchema)