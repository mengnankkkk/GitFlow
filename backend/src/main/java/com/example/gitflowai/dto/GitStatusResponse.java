package com.example.gitflowai.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

/**
 * Git 状态响应 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GitStatusResponse {
    private Set<String> added;
    private Set<String> modified;
    private Set<String> deleted;
    private Set<String> untracked;
    private Set<String> missing;
    private Set<String> conflicting;
}
