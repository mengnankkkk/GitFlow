//package com.example.gitflowai.controller;
//
//import com.alibaba.cloud.ai.dashscope.chat.DashScopeChatClient;
//import org.springframework.ai.chat.ChatClient;
//import org.springframework.ai.chat.prompt.Prompt;
//import org.springframework.ai.chat.prompt.PromptTemplate;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.Map;
//
//@RestController
//@RequestMapping("/api/ai")
//@CrossOrigin
//public class AiController {
//
//    private final ChatClient chatClient;
//
//    @Autowired
//    public AiController(ChatClient chatClient) {
//        this.chatClient = chatClient;
//    }
//
//    @PostMapping("/chat")
//    public Map<String, String> chat(@RequestBody Map<String, String> payload) {
//        String message = payload.get("message");
//        String repoPath = payload.get("repoPath");
//
//        // In a real app, we would inject repo context here
//        String systemText = "You are a helpful Git Assistant. The user is working in a repository at " + repoPath + ".";
//
//        // Simple call for now, function calling is handled automatically by Spring AI if configured
//        String response = chatClient.call(message);
//
//        return Map.of("reply", response);
//    }
//}
