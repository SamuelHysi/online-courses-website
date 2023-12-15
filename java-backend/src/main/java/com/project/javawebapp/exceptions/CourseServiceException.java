package com.project.javawebapp.exceptions;

public class CourseServiceException extends Exception {
    public CourseServiceException(String message, Throwable cause) {
        super(message, cause);
    }
}