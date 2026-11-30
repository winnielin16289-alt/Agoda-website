document.addEventListener("DOMContentLoaded", () => {
  const menuItems = document.querySelectorAll("#sidebar-menu li");
  const unreadBadge = document.getElementById("unread-badge");
  const messageInput = document.getElementById("message-input");
  const sendBtn = document.getElementById("send-btn");
  const chatMessages = document.getElementById("chat-messages");
  const threadPreview = document.getElementById("thread-preview");
  const userProfileBtn = document.getElementById("user-profile-btn");
  const viewBookingLink = document.getElementById("view-booking-link");
  const emailHotelLink = document.getElementById("email-hotel-link");

  // 1. 左側選單點擊切換選中狀態
  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      menuItems.forEach((el) => el.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // 取得目前格式化的時間 (YYYY/MM/DD HH:MM)
  function getCurrentFormattedTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${year}/${month}/${day} ${hours}:${minutes}`;
  }

  // 2. 發送訊息功能（含頭貼與傳送時間）
  function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return;

    // 外層訊息列
    const messageRow = document.createElement("div");
    messageRow.classList.add("message-row", "outgoing");

    // Alice 頭貼
    const avatar = document.createElement("div");
    avatar.classList.add("chat-avatar", "user-chat-avatar");
    avatar.textContent = "A";

    // 內容與時間包裝區
    const contentWrapper = document.createElement("div");
    contentWrapper.classList.add("message-content");

    // 訊息氣泡
    const bubble = document.createElement("div");
    bubble.classList.add("message-bubble", "user-message");
    bubble.textContent = text;

    // 傳送時間標籤
    const timeTag = document.createElement("span");
    timeTag.classList.add("message-time");
    timeTag.textContent = getCurrentFormattedTime();

    // 組合 DOM 結構
    contentWrapper.appendChild(bubble);
    contentWrapper.appendChild(timeTag);
    messageRow.appendChild(avatar);
    messageRow.appendChild(contentWrapper);

    chatMessages.appendChild(messageRow);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // 更新左側對話列表預覽文字
    threadPreview.textContent = text;

    // 回覆後移除未讀紅點提示
    if (unreadBadge) {
      unreadBadge.style.display = "none";
    }

    messageInput.value = "";
  }

  sendBtn.addEventListener("click", sendMessage);

  messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  });

  // 3. 上方用戶資訊點擊互動
  userProfileBtn.addEventListener("click", () => {
    alert("目前登入帳號：Alice（VIP 銅級會員）\nA金回饋餘額：NT$ 0");
  });

  // 4. 右側訂單連結點擊提示
  viewBookingLink.addEventListener("click", (e) => {
    e.preventDefault();
    alert("訂單編號：123456789755\n住宿名稱：輕鬆趣文旅 (Tokyo, Japan)\n入住日期：March 30, 2026 - April 01, 2026");
  });

  emailHotelLink.addEventListener("click", (e) => {
    e.preventDefault();
    messageInput.focus();
  });
});