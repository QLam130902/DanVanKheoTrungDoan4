package com.danvankheo.dto;

import lombok.Data;

@Data
public class PostRequest {
    private String title;
    private String content;
    private String summary;
    private String thumbnailUrl;
    private Long categoryId;
    private boolean published;
}
