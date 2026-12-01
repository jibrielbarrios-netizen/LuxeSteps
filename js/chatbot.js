document.addEventListener('DOMContentLoaded', () => {
  const widget = `
    <button class="chat-toggle" id="chat-toggle" aria-label="Open AI Shoe Assistant">💬</button>
    <div class="chat-window" id="chat-window">
      <div class="chat-header">
        <span>LuxeSteps AI Stylist</span>
        <button id="chat-close" style="background:none;border:none;color:#fff;cursor:pointer;">&times;</button>
      </div>
      <div class="chat-messages" id="chat-messages">
        <div class="msg-bot">Hi! I'm the LuxeSteps AI Assistant. Ask me about shoe sizing, running vs. casual recommendations, shipping, or GCash payments!</div>
      </div>
      <div class="chat-input-area">
        <input type="text" id="chat-input" placeholder="Ask about sizing, shoes, GCash...">
        <button id="chat-send">Send</button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', widget);

  const toggle = document.getElementById('chat-toggle');
  const win = document.getElementById('chat-window');
  const close = document.getElementById('chat-close');
  const send = document.getElementById('chat-send');
  const input = document.getElementById('chat-input');
  const msgs = document.getElementById('chat-messages');

  toggle.onclick = () => win.classList.toggle('open');
  close.onclick = () => win.classList.remove('open');

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    msgs.innerHTML += `<div class="msg-user">${text}</div>`;
    input.value = '';

    const reply = generateAIReply(text.toLowerCase());
    setTimeout(() => {
      msgs.innerHTML += `<div class="msg-bot">${reply}</div>`;
      msgs.scrollTop = msgs.scrollHeight;
    }, 350);
  }

  send.onclick = handleSend;
  input.addEventListener('keypress', e => { if (e.key === 'Enter') handleSend(); });
});

function generateAIReply(q) {
  if (q.includes('size') || q.includes('fit')) {
    return 'All LuxeSteps footwear follows standard US sizing. If you have wide feet or are between sizes, we recommend going 0.5 to 1 full size up for Running and Trail models.';
  }
  if (q.includes('gcash') || q.includes('pay') || q.includes('payment')) {
    return 'We accept instant GCash QR payments! Add your shoes to the bag, scan the QR code at checkout, and enter your 13-digit GCash Reference Number to confirm your order.';
  }
  if (q.includes('run') || q.includes('jog') || q.includes('sport')) {
    return 'For road running, I recommend the <strong>Aether Runner Pro (₱4,500)</strong>. For muddy or mountain trails, choose the waterproof <strong>Apex Trail GTX (₱5,900)</strong>.';
  }
  if (q.includes('casual') || q.includes('office') || q.includes('formal')) {
    return 'Check out the <strong>Velvet Court Classic (₱3,800)</strong> for smart-casual leather styling, or the <strong>Sovereign Chelsea Boot (₱6,400)</strong> for formal occasions.';
  }
  if (q.includes('ship') || q.includes('deliver')) {
    return 'Orders verified before 3:00 PM ship same-day! Metro Manila delivery takes 1–2 days; provincial orders take 3–5 business days.';
  }
  return 'I can help you pick the right shoe, check US sizing, or guide you through GCash QR checkout. What style are you shopping for today?';
}
