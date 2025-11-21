package com.example.gitflowai.ai;

import com.example.gitflowai.service.GitService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Description;

import java.util.function.Function;

@Configuration
public class GitToolsConfig {

    public record CommitRequest(String path, String message) {}
    public record BranchRequest(String path, String branchName) {}
    public record ResetRequest(String path, String ref) {}

    @Bean
    @Description("Commit changes to the git repository")
    public Function<CommitRequest, String> gitCommit(GitService gitService) {
        return request -> gitService.commit(request.path(), request.message());
    }

    @Bean
    @Description("Create a new branch and switch to it")
    public Function<BranchRequest, String> gitBranch(GitService gitService) {
        return request -> gitService.createBranch(request.path(), request.branchName());
    }
    
    @Bean
    @Description("Reset current branch to a specific reference (HARD reset)")
    public Function<ResetRequest, String> gitReset(GitService gitService) {
        return request -> gitService.reset(request.path(), request.ref());
    }
}
