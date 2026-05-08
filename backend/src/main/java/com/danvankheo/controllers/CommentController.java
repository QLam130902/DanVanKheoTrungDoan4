package com.danvankheo.controllers;

import com.danvankheo.models.Comment;
import com.danvankheo.payload.request.CommentRequest;
import com.danvankheo.services.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
public class CommentController {
    @Autowired
    private CommentService commentService;

    @GetMapping("/post/{postId}")
    public List<Comment> getCommentsByPost(@PathVariable Long postId) {
        return commentService.getCommentsByPostId(postId);
    }

    @PostMapping("/post/{postId}")
    @PreAuthorize("isAuthenticated()")
    public Comment addComment(@PathVariable Long postId, @RequestBody CommentRequest commentRequest) {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return commentService.createComment(postId, userDetails.getUsername(), commentRequest.getContent());
    }
}
