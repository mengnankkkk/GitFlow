package com.example.gitflowai.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * 请求日志拦截器 - 记录所有API请求
 */
@Component
public class LoggingInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String method = request.getMethod();
        String uri = request.getRequestURI();
        String queryString = request.getQueryString();
        String origin = request.getHeader("Origin");

        System.out.println("━━━━━━━━━━━━━━━━━━━���━━━━━━━━━━━━━━━━━━━━");
        System.out.println("📥 收到请求:");
        System.out.println("   方法: " + method);
        System.out.println("   路径: " + uri);
        if (queryString != null) {
            System.out.println("   参数: " + queryString);
        }
        if (origin != null) {
            System.out.println("   来源: " + origin);
        }
        System.out.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response,
                                Object handler, Exception ex) {
        int status = response.getStatus();
        String statusEmoji = status >= 200 && status < 300 ? "✅" : "❌";

        System.out.println("📤 响应完成: " + statusEmoji + " " + status);
        System.out.println();
    }
}
