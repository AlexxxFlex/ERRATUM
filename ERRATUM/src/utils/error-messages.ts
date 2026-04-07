export const DEFAULT_ERROR = "Une erreur est survenue, veuillez réessayer.";
export const PASSWORD_MISMATCH_ERROR =
  "Les mots de passe ne correspondent pas.";

export const AUTH_ERRORS: Partial<Record<number, string>> = {
  401: "Identifiants invalides.",
  500: "Erreur interne du serveur, veuillez réessayer.",
};

export const REGISTER_ERRORS: Partial<Record<number, string>> = {
  401: "Action non autorisée.",
  403: "Accès interdit.",
  500: "Erreur interne du serveur, veuillez réessayer.",
};

// 401 exclu : déclenche un signOut côté appelant, pas un message.
export const REFRESH_ERRORS: Partial<Record<number, string>> = {
  403: "Accès interdit.",
  500: "Erreur interne du serveur, veuillez réessayer.",
};

export const SESSION_ERRORS: Partial<Record<number, string>> = {
  403: "Accès interdit à cette session.",
  404: "Session introuvable.",
  500: "Erreur interne du serveur, veuillez réessayer.",
};

export const JOIN_ERRORS: Partial<Record<number, string>> = {
  403: "Vous êtes banni de cette session.",
  404: "Session introuvable.",
  409: "La session est pleine ou vous en êtes déjà membre.",
  500: "Erreur interne du serveur, veuillez réessayer.",
};

export const FATAL_CODES = [403, 404];

// Messages de modération
export const SESSION_REMOVED_MESSAGE = "La session a été supprimée.";
export const SESSION_KICKED_MESSAGE = "Vous avez été retiré de cette session.";
export const KICK_SUCCESS_MESSAGE = "Joueur exclu.";
export const BAN_SUCCESS_MESSAGE = "Joueur banni.";

export const PROFILE_ERRORS: Partial<Record<number, string>> = {
  401: "Action non autorisée.",
  422: "Les données saisies sont invalides.",
  500: "Erreur interne du serveur, veuillez réessayer.",
};

export const HISTORY_ERRORS: Partial<Record<number, string>> = {
  401: "Action non autorisée.",
  500: "Erreur interne du serveur, veuillez réessayer.",
};

export const PROFILE_UPDATE_SUCCESS = "Profil mis à jour avec succès.";
