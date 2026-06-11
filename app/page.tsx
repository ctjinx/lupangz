'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  // 1. 기존 게시판 상태 (완벽 보존)
  const [posts, setPosts] = useState<any[]>([]);
  const [selectedPost, setSelectedPost] = useState<any | null>(null);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', nickname: '', password: '', content: '' });

  // 2. 채팅 상태 (새로 추가)
  const [messages, setMessages] = useState<any[]>([]);
  const [chatNickname, setChatNickname] = useState('');
  const [chatContent, setChatContent] = useState('');

  // 3. 기존 게시판 함수 (완벽 보존)
  const fetchPosts = async () => {
    const { data } = await supabase.from('posts').select('*').order('created', { ascending: false });
    if (data) setPosts(data);
  };

  const addPost = async () => {
    if (!form.title || !form.nickname || !form.password || !form.content) return alert("빈칸을 채우세요.");
    const { error } = await supabase.from('posts').insert([form]);
    if (error) alert(error.message);
    else {
      setIsWriteModalOpen(false);
      setForm({ title: '', nickname: '', password: '', content: '' });
      fetchPosts();
    }
  };

  const deletePost = async (id: string, password: string) => {
    const inputPw = prompt("삭제 비밀번호를 입력하세요.");
    if (inputPw !== password) return alert("비밀번호가 다릅니다.");
    await supabase.from('posts').delete().eq('id', id);
    fetchPosts();
  };

  useEffect(() => { fetchPosts(); }, []);

  // 4. 레이아웃 (질문자님 코드 구조 유지)
  return (
    <main className="grid grid-cols-2 grid-rows-2 h-screen w-full bg-gray-100 overflow-hidden text-black">
      
      {/* 1. 게시판 (좌상단) */}
      <section className="border-r border-b border-gray-300 p-4 bg-white overflow-y-auto">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-bold">📋 게시판</h2>
          <button onClick={() => setIsWriteModalOpen(true)} className="bg-blue-600 text-white px-2 py-1 text-xs rounded">글쓰기</button>
        </div>
        <table className="w-full text-xs border-collapse">
          <thead><tr className="bg-gray-200"><th>제목</th><th>작성자</th><th>삭제</th></tr></thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-b text-center">
                <td className="p-1 cursor-pointer" onClick={() => setSelectedPost(p)}>{p.title}</td>
                <td>{p.nickname}</td>
                <td><button onClick={() => deletePost(p.id, p.password)} className="text-red-500">삭제</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* 2. 우측 상단 */}
      <section className="border-b border-gray-300 p-4 bg-white"><h2>💡 정보창</h2></section>

      {/* 3. 좌측 하단 (채팅 + 접속자 통합) */}
      <section className="border-r border-gray-300 p-4 bg-gray-50 flex flex-col overflow-hidden">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-bold text-sm">💬 실시간 채팅 및 접속자</h2>
        </div>
        <div className="flex flex-1 gap-2 overflow-hidden">
          <div className="flex-[3] flex flex-col overflow-hidden">
            <div className="flex-1 border bg-white overflow-y-auto p-2 text-xs mb-2 shadow-inner">
              {messages.map((m, i) => <div key={i}><b>{m.nickname}:</b> {m.content}</div>)}
            </div>
            <div className="flex gap-1">
              <input className="border p-1 w-16 text-[10px]" placeholder="닉네임" value={chatNickname} onChange={e => setChatNickname(e.target.value)} />
              <input className="border p-1 flex-1 text-xs" placeholder="메시지" value={chatContent} onChange={e => setChatContent(e.target.value)} />
              <button className="bg-blue-500 text-white px-2 text-xs">전송</button>
            </div>
          </div>
          <div className="flex-1 border bg-white p-2 text-[10px] overflow-y-auto">
            <div className="font-bold mb-1">👥 접속중</div>
            <div className="text-green-600">● {chatNickname || '나'}</div>
          </div>
        </div>
      </section>

      {/* 4. 우측 하단 */}
      <section className="p-4 bg-white"><h2>👥 기타</h2></section>

      {/* 글쓰기 팝업 */}
      {isWriteModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-lg w-80 flex flex-col gap-2">
            <input className="border p-1" placeholder="닉네임" onChange={e => setForm({...form, nickname: e.target.value})} />
            <input className="border p-1" placeholder="제목" onChange={e => setForm({...form, title: e.target.value})} />
            <input className="border p-1" type="password" placeholder="비밀번호" onChange={e => setForm({...form, password: e.target.value})} />
            <textarea className="border p-1" placeholder="내용" onChange={e => setForm({...form, content: e.target.value})} />
            <button onClick={addPost} className="bg-green-600 text-white p-2">등록하기</button>
            <button onClick={() => setIsWriteModalOpen(false)} className="text-gray-500">취소</button>
          </div>
        </div>
      )}
    </main>
  );
}
