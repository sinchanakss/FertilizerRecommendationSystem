package com.fertilizer.app;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@CrossOrigin(origins = "*")
public class FertilizerController {

    @GetMapping("/recommend")
    public String recommendFertilizer(@RequestParam double nitrogen,
                                      @RequestParam double phosphorus,
                                      @RequestParam double potassium) {

        String aiUrl = "http://127.0.0.1:5000/recommend?nitrogen=" + nitrogen +
                       "&phosphorus=" + phosphorus + "&potassium=" + potassium;

        RestTemplate restTemplate = new RestTemplate();
        return restTemplate.getForObject(aiUrl, String.class);
    }
}
