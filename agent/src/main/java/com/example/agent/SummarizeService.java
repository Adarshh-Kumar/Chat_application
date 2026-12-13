package com.example.agent;
import com.example.agent.aitools.CalculatorTool;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SummarizeService {
    private ChatClient chatClient;
    private List<Message>history=new ArrayList<>();
    @Autowired
    private CalculatorTool calculatorTool;

    public SummarizeService(ChatClient.Builder builder){
        this.chatClient=builder.build();
    }

    private final String System_Prompt = """
    ROLE:
    You are helpful ai assistant tool with access to external tools
    Rules:
    1. For arithmatic operations always use calculator tool
    2. After recieving tool results, explain the answer naturally
    
    """;

    public String chat(String message){

        history.add(new UserMessage(message));
        String response=chatClient.prompt()
                .messages(history)
                .tools(calculatorTool)
                .call()
                .content();
        history.add(new AssistantMessage(response));
        return response;
    }
}
