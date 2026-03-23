const SESSION_KEY = "steam_clone_session";

const guestSession = {
  isLoggedIn: false,
  profileName: "",
  avatarInitial: "G",
  notifications: 0,
  region: "South Korea",
  language: "English",
  languageCode: "en",
};

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);

  if (!raw) {
    return guestSession;
  }

  try {
    return { ...guestSession, ...JSON.parse(raw) };
  } catch {
    return guestSession;
  }
}

export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function setLanguage(languageCode) {
  const current = getSession();
  const next = {
    ...current,
    languageCode,
    language: languageCode === "ko" ? "Korean" : "English",
  };

  setSession(next);
  return next;
}

export function toggleMockLogin() {
  const current = getSession();

  if (current.isLoggedIn) {
    setSession({ ...guestSession, language: current.language, languageCode: current.languageCode });
    return getSession();
  }

  const loggedInSession = {
    isLoggedIn: true,
    profileName: "TarnishedKim",
    avatarInitial: "T",
    notifications: 3,
    region: "South Korea",
    language: current.language,
    languageCode: current.languageCode,
  };

  setSession(loggedInSession);
  return loggedInSession;
}
