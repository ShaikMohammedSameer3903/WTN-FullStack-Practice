package com.wipro.monolith.common;

/**
 * Thrown when a requested entity cannot be found in the monolith database.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
