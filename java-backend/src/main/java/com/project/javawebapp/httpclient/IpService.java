package com.project.javawebapp.httpclient;


import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

@Service
public class IpService {
    private static final String IPIFY_API_URL = "https://api.ipify.org";

    public String getAuthorIpAddress() throws IOException, InterruptedException {

        HttpResponse<String> response;
        try (HttpClient httpClient = HttpClient.newHttpClient()) {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(IPIFY_API_URL))
                    .build();

            response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        }

        return response.statusCode() == 200 ? response.body() : null;
    }
}