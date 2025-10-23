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
    alert(error);
  }
};

export const forgotPassword = (email) => sendPasswordResetEmail(auth, email);
