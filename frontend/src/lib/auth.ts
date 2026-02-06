// frontend/src/lib/auth.ts
// This file is kept for potential custom auth implementation
// Currently using next-auth for session management

import { signIn, signOut, getCsrfToken } from 'next-auth/react';

export interface AuthResult {
  success: boolean;
  message?: string;
  token?: string;
}

/**
 * Authenticates a user with email and password
 * @param email User's email address
 * @param password User's password
 * @returns Promise resolving to an AuthResult object
 */
export const authenticateUser = async (
  email: string,
  password: string
): Promise<AuthResult> => {
  try {
    // Using next-auth signIn function to authenticate
    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    if (result?.ok && !result.error) {
      return {
        success: true,
      };
    } else {
      return {
        success: false,
        message: result?.error || 'Authentication failed',
      };
    }
  } catch (error) {
    console.error('Authentication error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred during authentication',
    };
  }
};

/**
 * Checks if user is authenticated by checking for a valid session
 * @returns Boolean indicating if user is authenticated
 */
export const isAuthenticated = async (): Promise<boolean> => {
  // Check if there's a valid session using next-auth
  try {
    const session = await import('next-auth/react').then(({ getSession }) => 
      getSession()
    );
    
    return !!session;
  } catch (error) {
    console.error('Error checking authentication status:', error);
    return false;
  }
};

/**
 * Logs out the current user
 * @returns Promise resolving when logout is complete
 */
export const logoutUser = async (): Promise<void> => {
  // Using next-auth signOut function
  await signOut({ callbackUrl: '/login' });
};

/**
 * Gets the current user's access token
 * @returns Promise resolving to the access token or null
 */
export const getAccessToken = async (): Promise<string | null> => {
  try {
    const session = await import('next-auth/react').then(({ getSession }) => 
      getSession()
    );
    
    return session?.accessToken || null;
  } catch (error) {
    console.error('Error getting access token:', error);
    return null;
  }
};