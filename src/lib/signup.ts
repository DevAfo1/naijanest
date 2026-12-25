type SignupProfile = {
  name: string;
  email: string;
  phone: string;
  location: string;
  budget: string;
  plan: string;
  goals: string;
  password: string;
};

export async function createFirebaseAccount(profile: SignupProfile) {
  const [
    { createUserWithEmailAndPassword, deleteUser, updateProfile },
    { doc, serverTimestamp, setDoc },
    { getFirebaseServices },
  ] = await Promise.all([
    import("firebase/auth"),
    import("firebase/firestore/lite"),
    import("@/lib/firebase"),
  ]);
  const { auth, db } = getFirebaseServices();
  const credential = await createUserWithEmailAndPassword(
    auth,
    profile.email.trim(),
    profile.password,
  );
  const user = credential.user;

  try {
    await updateProfile(user, { displayName: profile.name.trim() });
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name: profile.name.trim(),
      email: user.email ?? profile.email.trim(),
      phone: profile.phone.trim(),
      location: profile.location.trim(),
      budget: profile.budget,
      plan: profile.plan,
      goals: profile.goals.trim(),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    try {
      await deleteUser(user);
    } catch (cleanupError) {
      console.error(
        "Could not remove the Firebase account after profile creation failed.",
        cleanupError,
      );
      throw new Error(
        "Your account was created, but its profile could not be saved. Please contact support.",
      );
    }

    throw error;
  }
}
