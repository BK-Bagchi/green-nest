import { auth } from "../firebase";
// prettier-ignore
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, updateProfile } from "firebase/auth";

export const loginWithEmail = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const registerWithEmail = async ({
  displayName,
  email,
  password,
  photoUrl,
}) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(userCredential.user, {
      displayName: displayName,
      photoURL: photoUrl || null,
    });

    return userCredential.user;
  } catch (error) {
    console.error("Register with email and password failed:", error);
    return error;
  }
};

export const userUpdateProfile = async (data) => {
  try {
    await updateProfile(
      auth.currentUser,
      data.photoURL
        ? { displayName: data.displayName, photoURL: data.photoURL }
        : { displayName: data.displayName }
    );

    await auth.currentUser.reload();
    return auth.currentUser;
  } catch (error) {
    console.error("Error updating profile:", error);
    throw error;
  }
};

export const forgotPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return;
  } catch (error) {
    console.error("Error sending password reset email:", error);
  }
};
