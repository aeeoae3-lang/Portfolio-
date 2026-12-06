import React, { createContext, useContext } from 'react';
import type { User } from 'firebase/auth';
import type { UserProfile, UserRole } from '../types';
import type { CatalogAccessTier, PendingUnlockTarget } from '../utils/accessControl';

import type { ActiveRoleScope } from '../utils/roleAccess';

export interface AuthAccessContextValue {
  user: User | null;
  userProfile: UserProfile | null;
  isAuthenticated: boolean;
  isOwner: boolean;
  isAuthLoading: boolean;
  isSigningIn: boolean;
  catalogAccessTier: CatalogAccessTier;
  activeRoleScope: ActiveRoleScope;
  openAuthModal: (mode?: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  signOut: () => Promise<void> | void;
  changeStudyRole: (role: UserRole) => Promise<void> | void;
  requestRoleChange: (role: UserRole) => void;
}

const DEFAULT_AUTH_ACCESS_CONTEXT: AuthAccessContextValue = {
  user: null,
  userProfile: null,
  isAuthenticated: false,
  isOwner: false,
  isAuthLoading: false,
  isSigningIn: false,
  catalogAccessTier: 'public',
  activeRoleScope: 'guest',
  openAuthModal: () => {},
  signOut: () => {},
  changeStudyRole: () => {},
  requestRoleChange: () => {}
};

const AuthAccessContext = createContext<AuthAccessContextValue>(DEFAULT_AUTH_ACCESS_CONTEXT);

export const AuthAccessProvider: React.FC<{
  value: AuthAccessContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <AuthAccessContext.Provider value={value}>{children}</AuthAccessContext.Provider>
);

export function useAuthAccess(): AuthAccessContextValue {
  return useContext(AuthAccessContext);
}
