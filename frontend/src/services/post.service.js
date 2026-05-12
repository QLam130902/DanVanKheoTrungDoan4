import axios from 'axios';
import authService from './auth.service';

const API_URL = 'http://localhost:8080/api/posts';

class PostService {
  getAllPosts() {
    return axios.get(API_URL);
  }

  getPostById(id) {
    return axios.get(`${API_URL}/${id}`);
  }

  createPost(title, content, summary, category, image, published = true, byline = '') {
    const user = authService.getCurrentUser();
    
    return axios.post(API_URL, {
      title,
      content,
      summary,
      category,
      image,
      published,
      byline
    }, {
      headers: {
        'Authorization': 'Bearer ' + user.token
      }
    });
  }

  getMyPosts() {
    const user = authService.getCurrentUser();
    return axios.get(`${API_URL}/my-posts`, {
      headers: { 'Authorization': 'Bearer ' + user.token }
    });
  }

  updatePost(id, title, content, summary, category, image, published, byline = '') {
    const user = authService.getCurrentUser();
    return axios.put(`${API_URL}/${id}`, {
      title,
      content,
      summary,
      category,
      image,
      published,
      byline
    }, {
      headers: { 'Authorization': 'Bearer ' + user.token }
    });
  }

  deletePost(id) {
    const user = authService.getCurrentUser();
    return axios.delete(`${API_URL}/${id}`, {
      headers: { 'Authorization': 'Bearer ' + user.token }
    });
  }
}

export default new PostService();
