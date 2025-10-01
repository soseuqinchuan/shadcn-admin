/**
 * Navigation translation key mapping
 * Maps navigation titles to i18n translation keys
 */
export const navTranslationKeys: Record<string, string> = {
  // Nav Groups
  General: 'nav.general',
  Pages: 'nav.pages',
  Other: 'nav.other',

  // General items
  Dashboard: 'nav.dashboard',
  Tasks: 'nav.tasks',
  Apps: 'nav.apps',
  Chats: 'nav.chats',
  Users: 'nav.users',
  'Secured by Clerk': 'nav.securedByClerk',

  // Auth items
  Auth: 'nav.auth',
  'Sign In': 'nav.signIn',
  'Sign In (2 Col)': 'nav.signIn2Col',
  'Sign Up': 'nav.signUp',
  'Forgot Password': 'nav.forgotPassword',
  OTP: 'nav.otp',
  'User Management': 'nav.userManagement',

  // Error items
  Errors: 'nav.errors',
  Unauthorized: 'nav.unauthorized',
  Forbidden: 'nav.forbidden',
  'Not Found': 'nav.notFound',
  'Internal Server Error': 'nav.internalServerError',
  'Maintenance Error': 'nav.maintenanceError',

  // Settings items
  Settings: 'nav.settings',
  Profile: 'nav.profile',
  Account: 'nav.account',
  Appearance: 'nav.appearance',
  Notifications: 'nav.notifications',
  Display: 'nav.display',

  // Other items
  'Help Center': 'nav.helpCenter',
}

/**
 * Get translation key for navigation title
 * Falls back to original title if no translation key found
 */
export function getNavTranslationKey(title: string): string {
  return navTranslationKeys[title] || title
}
