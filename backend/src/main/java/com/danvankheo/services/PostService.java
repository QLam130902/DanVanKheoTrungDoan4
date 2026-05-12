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
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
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
        try {
            System.out.println("DEBUG: Creating post for user: " + username);
            System.out.println("DEBUG: PostRequest category: " + postRequest.getCategory());
            
            User author = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("Error: Author not found."));
            
            // Tìm hoặc tạo mới Category dựa trên tên
            String categoryName = postRequest.getCategory();
            if (categoryName == null || categoryName.trim().isEmpty()) {
                categoryName = "Chưa phân loại";
            } else {
                categoryName = categoryName.trim();
            }
            
            final String finalCategoryName = categoryName;
            Category category;
            try {
                category = categoryRepository.findByName(finalCategoryName)
                        .orElseGet(() -> {
                            System.out.println("DEBUG: Creating new category: " + finalCategoryName);
                            Category newCat = new Category();
                            newCat.setName(finalCategoryName);
                            return categoryRepository.save(newCat);
                        });
            } catch (org.springframework.dao.DataIntegrityViolationException e) {
                // Nếu bị lỗi unique constraint (do collation DB coi là giống nhau), thử tìm lại lần nữa
                System.out.println("DEBUG: Category unique conflict, fetching existing: " + finalCategoryName);
                category = categoryRepository.findByName(finalCategoryName)
                        .orElseThrow(() -> new RuntimeException("Lỗi nghiêm trọng khi xử lý danh mục"));
            }
    
            Post post = new Post();
            post.setTitle(postRequest.getTitle());
            post.setContent(postRequest.getContent());
            post.setSummary(postRequest.getSummary());
            post.setThumbnailUrl(postRequest.getImage());
            post.setByline(postRequest.getByline());
            post.setPublished(postRequest.isPublished());
            post.setCategory(category);
            post.setAuthor(author);
    
            System.out.println("DEBUG: Saving post to repository...");
            Post savedPost = postRepository.save(post);
            System.out.println("DEBUG: Post saved successfully with ID: " + savedPost.getId());
            return savedPost;
        } catch (Exception e) {
            System.err.println("CRITICAL ERROR in createPost: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }
    public List<Post> getPostsByAuthor(String username) {
        return postRepository.findByAuthorUsernameOrderByCreatedAtDesc(username);
    }

    public Post updatePost(Long id, PostRequest postRequest, String username) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Error: Post not found."));

        // Kiểm tra quyền sở hữu (Chỉ tác giả hoặc ADMIN mới được sửa)
        if (!post.getAuthor().getUsername().equals(username)) {
            // Kiểm tra xem user có quyền ADMIN không (giả sử có quyền cao hơn)
            User user = userRepository.findByUsername(username).orElseThrow();
            boolean isAdmin = user.getRoles().stream().anyMatch(r -> r.getName().name().equals("ROLE_ADMIN"));
            if (!isAdmin) {
                throw new RuntimeException("Error: You don't have permission to update this post.");
            }
        }

        post.setTitle(postRequest.getTitle());
        post.setContent(postRequest.getContent());
        post.setSummary(postRequest.getSummary());
        post.setThumbnailUrl(postRequest.getImage());
        post.setByline(postRequest.getByline());
        post.setPublished(postRequest.isPublished());

        // Xử lý Category
        String categoryName = postRequest.getCategory();
        if (categoryName != null && !categoryName.trim().isEmpty()) {
            String finalCategoryName = categoryName.trim();
            Category category = categoryRepository.findByName(finalCategoryName)
                    .orElseGet(() -> {
                        Category newCat = new Category();
                        newCat.setName(finalCategoryName);
                        return categoryRepository.save(newCat);
                    });
            post.setCategory(category);
        }

        return postRepository.save(post);
    }

    public void deletePost(Long id, String username) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Error: Post not found."));

        // Kiểm tra quyền sở hữu
        if (!post.getAuthor().getUsername().equals(username)) {
            User user = userRepository.findByUsername(username).orElseThrow();
            boolean isAdmin = user.getRoles().stream().anyMatch(r -> r.getName().name().equals("ROLE_ADMIN"));
            if (!isAdmin) {
                throw new RuntimeException("Error: You don't have permission to delete this post.");
            }
        }

        postRepository.delete(post);
    }
}
