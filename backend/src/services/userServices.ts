import { User } from "../entity/User";

export const serviceCreateNewUser = (name: string, email: string, hashedPassword: string): User => {
  const newUser = new User();
  newUser.name = name;
  newUser.email = email;
  newUser.password = hashedPassword;
  return newUser;
};
export const serviceFindUser = async (name: string, password: string) => {
  try {
    return await User.findOne({
      where: { name, password },
    });
  } catch (error) {
    console.error("Error finding user:", error);
    throw error; // Rethrow so the caller knows it failed
  }
};

export const serviceFindUserById=async (uid:any) => {
  try {
    return await User.findOne({ where: { uid } });
  } catch (error) {
    console.error("Error finding user:", error);
    throw error; // Rethrow so the caller knows it failed
  }
};
export const serviceFindUserByEmail=async (email:any) => {
  try {
    return await User.findOne({ where: { email} });
  } catch (error) {
    console.error("Error finding user:", error);
    throw error; // Rethrow so the caller knows it failed
  }
};