
document.addEventListener('DOMContentLoaded', ()=>{
  // Simple quiz logic
  document.querySelectorAll('.choice').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const feedback = document.getElementById('quizFeedback');
      if(btn.textContent.trim() === 'Ginjal'){
        feedback.textContent = 'Benar! Ginjal berfungsi menyaring darah.';
        feedback.style.color = '#16D27F';
        // small confetti effect (text)
        setTimeout(()=>{ alert('🎉 Jawaban Benar! Lanjutkan ke materi.'); }, 300);
      } else {
        feedback.textContent = 'Belum tepat. Coba pikirkan proses penyaringan darah.';
        feedback.style.color = '#FFB020';
      }
    });
  });

  // Forum submit (demo client-side)
  const postForm = document.getElementById('postForm');
  postForm.addEventListener('submit', e=>{
    e.preventDefault();
    const text = document.getElementById('postText').value.trim();
    if(!text) return alert('Tulis sesuatu terlebih dahulu.');
    const threadList = document.getElementById('threadList');
    const div = document.createElement('div');
    div.className = 'thread';
    div.innerHTML = `<div class="meta">Topik: Baru — <span class="time">baru saja</span></div><div class="content">${text}</div><div class="actions"><button class="btn small">Balas</button> <button class="btn small outline">Like</button></div>`;
    threadList.prepend(div);
    document.getElementById('postText').value='';
  });

  // Start button smooth scroll to peta
  document.getElementById('startBtn').addEventListener('click', ()=>{
    document.querySelector('#peta').scrollIntoView({behavior:'smooth', block:'start'});
  });
});
