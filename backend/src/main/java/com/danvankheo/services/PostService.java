package com.danvankheo.services;

import com.danvankheo.dto.PostRequest;
import com.danvankheo.models.Category;
import com.danvankheo.models.Post;
import com.danvankheo.models.User;
import com.danvankheo.repositories.CategoryRepository;
import com.danvankheo.repositories.PostRepository;
import com.danvankheo.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostService {
    @Autowired
    private PostRepository postRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Post> getAllPublishedPosts() {
        return postRepository.findByPublishedTrueOrderByCreatedAtDesc();
    }

    public Post getPostById(Long id) {
        return postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Error: Post not found."));
    }

    public Post createPost(PostRequest postRequest, String username) {
        User author = userRepository.findByUsername(username).orElseThrow();
        
        // Tìm hoặc tạo mới Category dựa trên tên
        Category category = categoryRepository.findByName(postRequest.getCategory())
                .orElseGet(() -> {
                    Category newCat = new Category();
                    newCat.setName(postRequest.getCategory());
                    return categoryRepository.save(newCat);
                });

        Post post = new Post();
        post.setTitle(postRequest.getTitle());
        post.setContent(postRequest.getContent());
        post.setSummary(postRequest.getSummary());
        post.setThumbnailUrl(postRequest.getImage());
        post.setPublished(postRequest.isPublished());
        post.setCategory(category);
        post.setAuthor(author);

        return postRepository.save(post);
    }
}
