

async function test() {
  try {
    const loginResp = await fetch('http://localhost:8080/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'canbo', password: '123456' })
    });
    const loginData = await loginResp.json();
    const token = loginData.token;
    
    const postData = {
      title: "Trung đoàn 4, Sư đoàn 5 tổ chức làm công tác dân vận trên địa bàn đóng quân",
      content: "Nội dung bài viết thử nghiệm với tiếng Việt có dấu.",
      summary: "Tóm tắt bài viết thử nghiệm.",
      category: "Dân vận",
      image: "https://media.baoquankhu7.vn/fileman/Uploads/tbNews/43087/z613810364901975a5958c34ecec6653b68dabfaf2ca4c_20241217104055583.jpg"
    };
    
    const response = await fetch('http://localhost:8080/api/posts', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(postData)
    });
    
    const data = await response.json();
    console.log('SUCCESS:', data);
  } catch (error) {
    console.error('ERROR:', error);
  }
}

test();
