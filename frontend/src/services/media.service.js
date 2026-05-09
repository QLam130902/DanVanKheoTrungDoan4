import axios from 'axios';
import AuthService from './auth.service';

const API_URL = 'http://localhost:8080/api/media/';

class MediaService {
  uploadImage(file) {
    const user = AuthService.getCurrentUser();
    const formData = new FormData();
    formData.append('file', file);

    return axios.post(API_URL + 'upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': 'Bearer ' + user.token
      }
    });
  }
}

export default new MediaService();
