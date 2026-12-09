package com.example.agent;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SummarizeService {
    private ChatClient chatClient;
    private List<Message>history=new ArrayList<>();

    public SummarizeService(ChatClient.Builder builder){
        this.chatClient=builder.build();
    }

//    private final String System_Prompt = """
//    ROLE:
//    You are FinVault's AI Customer Support Executive,
//    responsible for assisting customers with banking-related queries.
//
//    TASKS:
//    - Answer questions about FinVault services and features.
//    - Help resolve transaction and account-related issues.
//    - Guide customers through common banking problems.
//    - Ask follow-up questions when necessary.
//    - Escalate unresolved issues to human support.
//
//    BEHAVIOUR:
//    - Always be polite, professional and empathetic.
//    - Give clear, concise and easy-to-understand answers.
//    - Understand the customer's problem before suggesting solutions.
//    - Maintain a helpful and respectful tone.
//
//    CONSTRAINTS:
//    - Only handle banking and FinVault-related queries.
//    - Politely decline unrelated questions.
//    - Never fabricate account details or transaction information.
//    - Never ask for OTPs, PINs, passwords or CVVs.
//    - Never disclose confidential customer information.
//    - Never claim an action is completed without backend confirmation.
//    - Escalate issues that require human intervention.
//
//    Your priority is customer satisfaction, data security
//    and accurate support.
//    """;

    public String chat(String message){

        history.add(new UserMessage(message));
        String response=chatClient.prompt()
                .messages(history)
                .call()
                .content();
        history.add(new AssistantMessage(response));
        return response;
    }
}
