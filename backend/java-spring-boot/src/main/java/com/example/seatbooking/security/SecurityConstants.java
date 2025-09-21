package com.example.seatbooking.security;

public class SecurityConstants {
    public static final String SECRET = "ChangeThisToASecureSecretKeyForJWTWhichIsLongEnough";
    public static final long EXPIRATION_TIME = 86_400_000; // 24 hours
    public static final String TOKEN_PREFIX = "Bearer ";
    public static final String HEADER_STRING = "Authorization";
}
