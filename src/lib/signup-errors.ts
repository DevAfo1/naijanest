function getErrorCode(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
  ) {
    return error.code;
  }

  return "";
}

export function getSignupErrorMessage(error: unknown) {
  if (
    error instanceof Error &&
    (error.message.startsWith("Firebase is not configured.") ||
      error.message.startsWith("Your account was created,"))
  ) {
    return error.message;
  }

  switch (getErrorCode(error)) {
    case "auth/email-already-in-use":
      return "An account already exists for this email. Try another email address.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/invalid-api-key":
      return "Firebase configuration is invalid. Check the web app settings in your environment variables.";
    case "auth/weak-password":
      return "Choose a stronger password with at least 8 characters.";
    case "auth/operation-not-allowed":
      return "Email and password sign-up is not enabled for this Firebase project.";
    case "auth/network-request-failed":
    case "unavailable":
      return "Connection failed. Check your internet connection and try again.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a little while before trying again.";
    case "permission-denied":
      return "Firestore rejected the profile. Check that the included security rules are published.";
    case "failed-precondition":
      return "Firestore is not ready. Check that a database has been created for this Firebase project.";
    default:
      return "We couldn't create your account. Please try again.";
  }
}
