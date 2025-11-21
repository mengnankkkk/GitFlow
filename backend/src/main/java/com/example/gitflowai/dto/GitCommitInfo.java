package com.example.gitflowai.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Git 提交信息 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GitCommitInfo {
    private String hash;
    private String shortHash;
    private String message;
    private String author;
    private String email;
    private long timestamp;
    private String date;
}
