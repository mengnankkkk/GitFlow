package com.example.gitflowai.controller;

import com.example.gitflowai.dto.GitCommitInfo;
import com.example.gitflowai.dto.GitCommitRequest;
import com.example.gitflowai.dto.GitStageRequest;
import com.example.gitflowai.dto.GitStatusResponse;
import com.example.gitflowai.service.GitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Git 操作控制器
 */
@RestController
@RequestMapping("/api/git")
@CrossOrigin
public class GitController {

    private final GitService gitService;

    @Autowired
    public GitController(GitService gitService) {
        this.gitService = gitService;
    }

    /**
     * 获取仓库状态
     */
    @GetMapping("/status")
    public ResponseEntity<?> getStatus(@RequestParam String repoPath) {
        try {
            GitStatusResponse status = gitService.getDetailedStatus(repoPath);
            return ResponseEntity.ok(status);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 获取文件列表
     */
    @GetMapping("/files")
    public ResponseEntity<?> listFiles(@RequestParam String repoPath) {
        try {
            List<String> files = gitService.listFiles(repoPath);
            return ResponseEntity.ok(Map.of("files", files));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 获取文件内容
     */
    @GetMapping("/file-content")
    public ResponseEntity<?> getFileContent(
            @RequestParam String repoPath,
            @RequestParam String filePath,
            @RequestParam(required = false) String ref) {
        try {
            String content = gitService.getFileContent(repoPath, filePath, ref);
            return ResponseEntity.ok(Map.of("content", content, "filePath", filePath));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 获取提交历史
     */
    @GetMapping("/log")
    public ResponseEntity<?> getCommitLog(
            @RequestParam String repoPath,
            @RequestParam(defaultValue = "50") int limit) {
        try {
            List<GitCommitInfo> commits = gitService.getCommitLog(repoPath, limit);
            return ResponseEntity.ok(Map.of("commits", commits));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 暂存文件
     */
    @PostMapping("/stage")
    public ResponseEntity<?> stageFiles(@RequestBody GitStageRequest request) {
        try {
            gitService.stageFiles(request.getRepoPath(), request.getFiles());
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "文件已暂存",
                    "files", request.getFiles()
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 提交更改
     */
    @PostMapping("/commit")
    public ResponseEntity<?> commitChanges(@RequestBody GitCommitRequest request) {
        try {
            GitCommitInfo commitInfo = gitService.commitChanges(
                    request.getRepoPath(),
                    request.getMessage(),
                    request.getFiles()
            );
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "提交成功",
                    "commit", commitInfo
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 创建分支
     */
    @PostMapping("/branch")
    public ResponseEntity<?> createBranch(
            @RequestParam String repoPath,
            @RequestParam String branchName) {
        try {
            String result = gitService.createBranch(repoPath, branchName);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result,
                    "branch", branchName
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 重置到指定提交
     */
    @PostMapping("/reset")
    public ResponseEntity<?> reset(
            @RequestParam String repoPath,
            @RequestParam String ref) {
        try {
            String result = gitService.reset(repoPath, ref);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result,
                    "ref", ref
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Git Fetch
     */
    @PostMapping("/fetch")
    public ResponseEntity<?> fetch(@RequestParam String repoPath) {
        try {
            String result = gitService.fetch(repoPath);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Git Pull
     */
    @PostMapping("/pull")
    public ResponseEntity<?> pull(@RequestParam String repoPath) {
        try {
            String result = gitService.pull(repoPath);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Git Push
     */
    @PostMapping("/push")
    public ResponseEntity<?> push(@RequestParam String repoPath) {
        try {
            String result = gitService.push(repoPath);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Git Stash
     */
    @PostMapping("/stash")
    public ResponseEntity<?> stash(
            @RequestParam String repoPath,
            @RequestParam(required = false) String message) {
        try {
            String result = gitService.stash(repoPath, message);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Git Stash Pop
     */
    @PostMapping("/stash-pop")
    public ResponseEntity<?> stashPop(@RequestParam String repoPath) {
        try {
            String result = gitService.stashPop(repoPath);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 列出所有分支
     */
    @GetMapping("/branches")
    public ResponseEntity<?> listBranches(@RequestParam String repoPath) {
        try {
            List<String> branches = gitService.listBranches(repoPath);
            String currentBranch = gitService.getCurrentBranch(repoPath);
            return ResponseEntity.ok(Map.of(
                    "branches", branches,
                    "currentBranch", currentBranch
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 切换分支
     */
    @PostMapping("/checkout")
    public ResponseEntity<?> checkoutBranch(
            @RequestParam String repoPath,
            @RequestParam String branchName) {
        try {
            String result = gitService.checkoutBranch(repoPath, branchName);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result,
                    "branch", branchName
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 删除分支
     */
    @DeleteMapping("/branch")
    public ResponseEntity<?> deleteBranch(
            @RequestParam String repoPath,
            @RequestParam String branchName) {
        try {
            String result = gitService.deleteBranch(repoPath, branchName);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result,
                    "branch", branchName
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * 合并分支
     */
    @PostMapping("/merge")
    public ResponseEntity<?> mergeBranch(
            @RequestParam String repoPath,
            @RequestParam String branchName) {
        try {
            String result = gitService.mergeBranch(repoPath, branchName);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result,
                    "branch", branchName
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
