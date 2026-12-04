const f = document.getElementById('f'), abrir = document.getElementById('abrir');
const hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
f.data.min = hoje.toISOString().slice(0, 10);

/* os botões de agendar já deixam o serviço escolhido */
document.querySelectorAll('[data-servico]').forEach(b => b.addEventListener('click', () => { f.servico.value = b.dataset.servico; abrir.hidden = true }));

f.addEventListener('input', () => abrir.hidden = true);
f.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  const msg = `Olá, vim pela sua LinkPage, e gostaria de um agendamento!

${[['Nome', d.nome], ['Telefone', d.tel], ['E-mail', d.email], ['Serviço', d.servico], ['Data', d.data && d.data.split('-').reverse().join('/')], ['Turno', d.turno]]
  .filter(([, v]) => v && v.trim()).map(([k, v]) => `*${k}:* ${v.trim()}`).join('\n')}`;
  abrir.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  abrir.hidden = false;   // reserva caso o navegador bloqueie a abertura automática
  window.open(abrir.href, '_blank', 'noopener');
});
