import axios from 'axios';
import authService from './auth.service';

const API_URL = 'http://localhost:8080/api/posts';

class PostService {
  getAllPosts() {
    return axios.get(API_URL);
  }

  createPost(title, content, summary, category, image) {
    const user = authService.getCurrentUser();
    
    return axios.post(API_URL, {
      title,
      content,
      summary,
      category,
      image
    }, {
      headers: {
        'Authorization': 'Bearer ' + user.token
      }
    });
  }
}

export default new PostService();
