package com.example.gitflowai.dto;

import lombok.Data;

import java.util.List;

/**
 * Git 提交请求 DTO
 */
@Data
public class GitCommitRequest {
    private String repoPath;
    private String message;
    private List<String> files;
}
