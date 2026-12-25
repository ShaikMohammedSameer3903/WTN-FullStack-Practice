package com.wipro.monolith.common;

/**
 * Thrown when a unique constraint (code or email) is violated.
 */
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }
}
