package com.danvankheo.dto;

import lombok.Data;

@Data
public class PostRequest {
    private String title;
    private String content;
    private String summary;
    private String image;
    private String category;
    private String byline;
    private boolean published = true;
}
