package com.example.agent.aitools;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
public class CalculatorTool {

    @Tool(description = "Performs Arithmatic operations supported operations:add, subtract, multiply, divide , mod, power")
    public double Calculator(
            @ToolParam(description = "operation: add,subtract,multiply,divide,mod,power") String operation,
            @ToolParam(description = "first number") double a,
            @ToolParam(description = "second number") double b) throws IllegalAccessException {

        if (operation.equals("add")) {
            return a + b;
        } else if (operation.equals("subtract")) {
            return a - b;
        } else if (operation.equals("multiply")) {
            return a * b;
        } else if (operation.equals("divide")) {
            if (b == 0) {
                throw new IllegalAccessException("can t divide by zero");
            }
            return a / b;
        } else if (operation.equals("mod")) {
            if (b == 0) {
                throw new IllegalAccessException("b cant be zero");
            }
            return a % b;
        } else if (operation.equals("power")) {
            return Math.pow(a, b);
        } else {
            throw new IllegalAccessException("Not supported");
        }
    }
}