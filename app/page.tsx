'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [posts, setPosts] = useState<any[]>([]);
  const [form, setForm] = useState({ title: '', nickname: '', password: '', content: '' });
  const [selectedPost, setSelectedPost] = useState<any | null>(null); // 선택된 글 내용을 저장

  const fetchPosts = async () => {
    const { data } = await supabase.from('posts').select('*').order('created', { ascending: false });
    if (data) setPosts(data);
  };

  // 글 클릭 시 조회수 증가 및 상세 내용 열기
  const openPost = async (post: any) => {
    await supabase.from('posts').update({ view: post.view + 1 }).eq('id', post.id);
    setSelectedPost(post);
    fetchPosts();
  };

  const addPost = async () => {
    if (!form.title || !form.nickname || !form.password || !form.content) return alert("빈칸을 채워주세요.");
    await supabase.from('posts').insert([{ ...form, view: 0, created: new Date().toISOString() }]);
    setForm({ title: '', nickname: '', password: '', content: '' });
    fetchPosts();
  };

  useEffect(() => { fetchPosts(); }, []);

  const excelStyle = {
    cell: { border: '1px solid #dcdcdc', padding: '8px 12px', color: '#404040', cursor: 'pointer' },
    header: { backgroundColor: '#e0e0e0', fontWeight: 'bold', border: '1px solid #c0c0c0', padding: '8px 12px', color: '#333' }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f0f0f0', minHeight: '100vh', color: '#404040' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: 'white', padding: '20px', border: '1px solid #a0a0a0' }}>
        
        {/* 입력폼 (생략) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '30px', padding: '15px', backgroundColor: '#f8f8f8', border: '1px solid #ccc' }}>
          <input placeholder="제목" onChange={e => setForm({...form, title: e.target.value})} value={form.title} style={{ gridColumn: 'span 2', padding: '5px' }} />
          <input placeholder="닉네임" onChange={e => setForm({...form, nickname: e.target.value})} value={form.nickname} style={{ padding: '5px' }} />
          <input type="password" placeholder="비밀번호" onChange={e => setForm({...form, password: e.target.value})} value={form.password} style={{ padding: '5px' }} />
          <textarea placeholder="내용" onChange={e => setForm({...form, content: e.target.value})} value={form.content} style={{ gridColumn: 'span 2', padding: '5px', height: '60px' }} />
          <button onClick={addPost} style={{ gridColumn: 'span 2', padding: '8px', backgroundColor: '#217346', color: 'white', border: 'none', cursor: 'pointer' }}>글 등록</button>
        </div>

        {/* 게시판 목록 */}
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #a0a0a0' }}>
          <thead><tr>{['번호', '제목', '작성자', '조회수', '작성일'].map(h => <th key={h} style={excelStyle.header}>{h}</th>)}</tr></thead>
          <tbody>
            {posts.map((post, i) => (
              <tr key={post.id} onClick={() => openPost(post)}>
                <td style={excelStyle.cell}>{i + 1}</td>
                <td style={{...excelStyle.cell, color: '#0066cc', textDecoration: 'underline'}}>{post.title}</td>
                <td style={excelStyle.cell}>{post.nickname}</td>
                <td style={excelStyle.cell}>{post.view}</td>
                <td style={excelStyle.cell}>{new Date(post.created).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 상세 보기 모달 */}
        {selectedPost && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ backgroundColor: 'white', padding: '30px', width: '500px', border: '2px solid #217346' }}>
              <h2>{selectedPost.title}</h2>
              <p><strong>작성자:</strong> {selectedPost.nickname}</p>
              <hr />
              <p style={{ minHeight: '100px' }}>{selectedPost.content}</p>
              <button onClick={() => setSelectedPost(null)}>닫기</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}