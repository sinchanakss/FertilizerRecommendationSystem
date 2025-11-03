package com.fertilizer.app;

import org.springframework.stereotype.Service;

@Service
public class FertilizerService {

    public String recommendFertilizer(double nitrogen, double phosphorus, double potassium) {
        if (nitrogen < 50 && phosphorus < 50 && potassium < 50) {
            return "Use NPK 20-20-20 fertilizer (balanced nutrients)";
        } else if (nitrogen < 30) {
            return "Use Urea fertilizer (high nitrogen)";
        } else if (phosphorus < 30) {
            return "Use DAP fertilizer (high phosphorus)";
        } else if (potassium < 30) {
            return "Use MOP fertilizer (high potassium)";
        } else {
            return "Soil nutrients are sufficient — no fertilizer needed!";
        }
    }
}
