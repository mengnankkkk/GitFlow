package com.example.gitflowai.dto;

import lombok.Data;

import java.util.List;

/**
 * Git 暂存请求 DTO
 */
@Data
public class GitStageRequest {
    private String repoPath;
    private List<String> files;
}
