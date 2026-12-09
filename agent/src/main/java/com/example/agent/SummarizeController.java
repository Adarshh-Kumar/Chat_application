package com.example.agent;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class SummarizeController {
    @Autowired
    private SummarizeService summarizeService;



    @PostMapping("/chat")
    public String chat(@RequestBody String message){
        return summarizeService.chat(message);
    }
}
