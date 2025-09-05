import { posts } from '@/api/index';

export function getPosts(params) {
  return posts.get('/', { params });
}

export function getPostsCount() {
  return posts.get('/');
}

export function getPostById(id) {
  return posts.get(`/${id}`);
}

export async function createPost(data) {
  // 기존 포스트들을 가져와서 다음 ID 계산
  const response = await getPosts();
  const postsList = response.data;

  // 기존 ID들 중에서 가장 큰 숫자 찾기
  let maxId = 0;
  postsList.forEach(post => {
    const id = parseInt(post.id);
    if (!isNaN(id) && id > maxId) {
      maxId = id;
    }
  });

  // 다음 ID는 최대값 + 1
  const nextId = (maxId + 1).toString();

  // ID를 포함한 데이터로 포스트 생성
  return posts.post('/', {
    ...data,
    id: nextId,
    createdAt: data.createdAt || Date.now(),
  });
}

export function updatePost(id, data) {
  console.log('updatePost - id:', id, 'data:', data);
  return posts.put(`/${id}`, data);
}

export function deletePost(id) {
  return posts.delete(`/${id}`);
}
