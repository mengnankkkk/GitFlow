package com.example.gitflowai.service;

import com.example.gitflowai.dto.GitCommitInfo;
import com.example.gitflowai.dto.GitStatusResponse;
import org.eclipse.jgit.api.Git;
import org.eclipse.jgit.api.Status;
import org.eclipse.jgit.api.errors.GitAPIException;
import org.eclipse.jgit.lib.ObjectId;
import org.eclipse.jgit.lib.ObjectLoader;
import org.eclipse.jgit.lib.Repository;
import org.eclipse.jgit.revwalk.RevCommit;
import org.eclipse.jgit.revwalk.RevWalk;
import org.eclipse.jgit.storage.file.FileRepositoryBuilder;
import org.eclipse.jgit.treewalk.TreeWalk;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.*;

@Service
public class GitService {

    private static final SimpleDateFormat DATE_FORMAT = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

    public Git openRepo(String path) throws IOException {
        File repoDir = new File(path, ".git");
        Repository repository = new FileRepositoryBuilder()
                .setGitDir(repoDir)
                .readEnvironment()
                .findGitDir()
                .build();
        return new Git(repository);
    }

    /**
     * 获取仓库状态（包含所有类型的文件变更）
     */
    public GitStatusResponse getDetailedStatus(String path) throws Exception {
        try (Git git = openRepo(path)) {
            Status status = git.status().call();
            return new GitStatusResponse(
                    status.getAdded(),
                    status.getModified(),
                    status.getRemoved(),
                    status.getUntracked(),
                    status.getMissing(),
                    status.getConflicting()
            );
        }
    }

    /**
     * 获取文件内容
     */
    public String getFileContent(String repoPath, String filePath, String ref) throws Exception {
        try (Git git = openRepo(repoPath)) {
            Repository repository = git.getRepository();

            // 如果没有指定 ref，使用 HEAD
            if (ref == null || ref.isEmpty()) {
                ref = "HEAD";
            }

            ObjectId commitId = repository.resolve(ref);
            if (commitId == null) {
                throw new IllegalArgumentException("无法解析引用: " + ref);
            }

            try (RevWalk revWalk = new RevWalk(repository)) {
                RevCommit commit = revWalk.parseCommit(commitId);
                try (TreeWalk treeWalk = new TreeWalk(repository)) {
                    treeWalk.addTree(commit.getTree());
                    treeWalk.setRecursive(true);

                    while (treeWalk.next()) {
                        if (treeWalk.getPathString().equals(filePath)) {
                            ObjectId objectId = treeWalk.getObjectId(0);
                            ObjectLoader loader = repository.open(objectId);
                            return new String(loader.getBytes(), StandardCharsets.UTF_8);
                        }
                    }
                }
            }

            throw new IllegalArgumentException("文件不存在: " + filePath);
        }
    }

    /**
     * 获取提交历史
     */
    public List<GitCommitInfo> getCommitLog(String repoPath, int limit) throws Exception {
        try (Git git = openRepo(repoPath)) {
            Iterable<RevCommit> commits = git.log().setMaxCount(limit).call();
            List<GitCommitInfo> commitInfos = new ArrayList<>();

            for (RevCommit commit : commits) {
                GitCommitInfo info = new GitCommitInfo();
                info.setHash(commit.getName());
                info.setShortHash(commit.getName().substring(0, 7));
                info.setMessage(commit.getFullMessage().trim());
                info.setAuthor(commit.getAuthorIdent().getName());
                info.setEmail(commit.getAuthorIdent().getEmailAddress());
                info.setTimestamp(commit.getCommitTime() * 1000L);
                info.setDate(DATE_FORMAT.format(new Date(commit.getCommitTime() * 1000L)));
                commitInfos.add(info);
            }

            return commitInfos;
        }
    }

    /**
     * 暂存文件
     */
    public void stageFiles(String repoPath, List<String> files) throws Exception {
        try (Git git = openRepo(repoPath)) {
            for (String file : files) {
                git.add().addFilepattern(file).call();
            }
        }
    }

    /**
     * 提交更改
     */
    public GitCommitInfo commitChanges(String repoPath, String message, List<String> files) throws Exception {
        try (Git git = openRepo(repoPath)) {
            // 先暂存指定的文件
            if (files != null && !files.isEmpty()) {
                for (String file : files) {
                    git.add().addFilepattern(file).call();
                }
            } else {
                // 如果没有指定文件，暂存所有更改
                git.add().addFilepattern(".").call();
            }

            // 提交
            RevCommit commit = git.commit().setMessage(message).call();

            // 返回提交信息
            GitCommitInfo info = new GitCommitInfo();
            info.setHash(commit.getName());
            info.setShortHash(commit.getName().substring(0, 7));
            info.setMessage(commit.getFullMessage().trim());
            info.setAuthor(commit.getAuthorIdent().getName());
            info.setEmail(commit.getAuthorIdent().getEmailAddress());
            info.setTimestamp(commit.getCommitTime() * 1000L);
            info.setDate(DATE_FORMAT.format(new Date(commit.getCommitTime() * 1000L)));

            return info;
        }
    }

    /**
     * 获取工作目录中的所有文件
     */
    public List<String> listFiles(String repoPath) throws Exception {
        try (Git git = openRepo(repoPath)) {
            Repository repository = git.getRepository();
            File workTree = repository.getWorkTree();
            List<String> files = new ArrayList<>();
            listFilesRecursive(workTree, workTree, files);
            return files;
        }
    }

    private void listFilesRecursive(File root, File current, List<String> files) {
        if (current.isDirectory()) {
            // 跳过 .git 目录
            if (current.getName().equals(".git")) {
                return;
            }
            File[] children = current.listFiles();
            if (children != null) {
                for (File child : children) {
                    listFilesRecursive(root, child, files);
                }
            }
        } else {
            // 获取相对路径
            String relativePath = root.toPath().relativize(current.toPath()).toString();
            // 统一使用正斜杠
            relativePath = relativePath.replace("\\", "/");
            files.add(relativePath);
        }
    }

    // 保留原有的方法以保持向后兼容
    public String getStatus(String path) {
        try (Git git = openRepo(path)) {
            return git.status().call().getModified().toString();
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    public String commit(String path, String message) {
        try (Git git = openRepo(path)) {
            git.add().addFilepattern(".").call();
            git.commit().setMessage(message).call();
            return "Committed: " + message;
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    public String createBranch(String path, String branchName) {
        try (Git git = openRepo(path)) {
            git.branchCreate().setName(branchName).call();
            git.checkout().setName(branchName).call();
            return "Switched to new branch: " + branchName;
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    public String reset(String path, String ref) {
        try (Git git = openRepo(path)) {
             git.reset().setRef(ref).setMode(org.eclipse.jgit.api.ResetCommand.ResetType.HARD).call();
             return "Reset to " + ref;
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    /**
     * Git Fetch - 从远程仓库获取更新
     */
    public String fetch(String repoPath) throws Exception {
        try (Git git = openRepo(repoPath)) {
            git.fetch().call();
            return "Fetch 成功";
        }
    }

    /**
     * Git Pull - 拉取并合并远程分支
     */
    public String pull(String repoPath) throws Exception {
        try (Git git = openRepo(repoPath)) {
            git.pull().call();
            return "Pull 成功";
        }
    }

    /**
     * Git Push - 推送到远程仓库
     */
    public String push(String repoPath) throws Exception {
        try (Git git = openRepo(repoPath)) {
            git.push().call();
            return "Push 成功";
        }
    }

    /**
     * Git Stash - 暂存当前工作区
     */
    public String stash(String repoPath, String message) throws Exception {
        try (Git git = openRepo(repoPath)) {
            git.stashCreate()
                    .setIncludeUntracked(true)
                    .setWorkingDirectoryMessage(message != null ? message : "Stashed changes")
                    .call();
            return "Stash 成功";
        }
    }

    /**
     * Git Stash Pop - 恢复最近的 stash
     */
    public String stashPop(String repoPath) throws Exception {
        try (Git git = openRepo(repoPath)) {
            git.stashApply().call();
            git.stashDrop().call();
            return "Stash Pop 成功";
        }
    }

    /**
     * 列出所有分支
     */
    public List<String> listBranches(String repoPath) throws Exception {
        try (Git git = openRepo(repoPath)) {
            List<String> branches = new ArrayList<>();
            git.branchList().call().forEach(ref -> {
                String branchName = ref.getName();
                // 移除 refs/heads/ 前缀
                if (branchName.startsWith("refs/heads/")) {
                    branchName = branchName.substring("refs/heads/".length());
                }
                branches.add(branchName);
            });
            return branches;
        }
    }

    /**
     * 获取当前分支名称
     */
    public String getCurrentBranch(String repoPath) throws Exception {
        try (Git git = openRepo(repoPath)) {
            return git.getRepository().getBranch();
        }
    }

    /**
     * 切换分支
     */
    public String checkoutBranch(String repoPath, String branchName) throws Exception {
        try (Git git = openRepo(repoPath)) {
            git.checkout().setName(branchName).call();
            return "已切换到分支: " + branchName;
        }
    }

    /**
     * 删除分支
     */
    public String deleteBranch(String repoPath, String branchName) throws Exception {
        try (Git git = openRepo(repoPath)) {
            git.branchDelete().setBranchNames(branchName).call();
            return "已删除分支: " + branchName;
        }
    }

    /**
     * 合并分支
     */
    public String mergeBranch(String repoPath, String branchName) throws Exception {
        try (Git git = openRepo(repoPath)) {
            Repository repository = git.getRepository();
            ObjectId mergeBase = repository.resolve(branchName);
            git.merge().include(mergeBase).call();
            return "已合并分支: " + branchName;
        }
    }
}
