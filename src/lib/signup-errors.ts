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
    case "auth/weak-password":
      return "Choose a stronger password with at least 8 characters.";
    case "auth/operation-not-allowed":
      return "Email and password sign-up is not enabled for this Firebase project.";
    case "auth/network-request-failed":
      return "Connection failed. Check your internet connection and try again.";
    case "permission-denied":
      return "Firestore rejected the profile. Check that the included security rules are published.";
    default:
      return "We couldn't create your account. Please try again.";
  }
}
